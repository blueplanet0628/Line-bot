def get_survey_flex_message(filtered_question_data=None, filtered_survey_data=None):
    """
    Generate a dynamic survey flex message based on filtered question and survey data
    
    Args:
        filtered_question_data: List of survey documents with nested questions array
        filtered_survey_data: List of survey documents with headerColor, font, gap, buttonStyle
    """
    
    def convert_font_size(font_value):
        """Convert numeric font size to LINE-compatible string"""
        if isinstance(font_value, (int, str)):
            try:
                font_num = int(font_value)
                if font_num <= 12:
                    return "xs"
                elif font_num <= 14:
                    return "sm"
                elif font_num <= 16:
                    return "md"
                elif font_num <= 18:
                    return "lg"
                else:
                    return "xl"
            except ValueError:
                pass
        return "sm"  # default
    
    def convert_gap_size(gap_value):
        """Convert numeric gap size to LINE-compatible string"""
        if isinstance(gap_value, (int, str)):
            try:
                gap_num = int(gap_value)
                if gap_num <= 5:
                    return "xs"
                elif gap_num <= 10:
                    return "sm"
                elif gap_num <= 15:
                    return "md"
                elif gap_num <= 20:
                    return "lg"
                else:
                    return "xl"
            except ValueError:
                pass
        return "md"  # default
    
    # Default values if no data provided
    if not filtered_question_data:
        filtered_question_data = []
    if not filtered_survey_data:
        filtered_survey_data = []
    
    # Get survey styling from filtered_survey_data (use first item if available)
    survey_style = {}
    if filtered_survey_data:
        survey_style = filtered_survey_data[0]
    
    # Default styling values
    header_color = survey_style.get("headerColor", "#333333")
    font_size = convert_font_size(survey_style.get("font", "sm"))
    gap_size = convert_gap_size(survey_style.get("gap", "md"))
    button_style = survey_style.get("buttonStyle", "secondary")
    
    # Validate button_style to ensure it's a valid LINE button style
    valid_button_styles = ["primary", "secondary", "link"]
    if button_style not in valid_button_styles:
        print(f"Warning: Invalid button style '{button_style}', using 'secondary' instead")
        button_style = "secondary"
    
    # Debug: Print the button style being used
    print(f"Using button style: {button_style}")
    
    def validate_flex_message(message):
        """Validate flex message structure"""
        try:
            # Check required top-level fields
            if "type" not in message or message["type"] != "flex":
                print("Error: Missing or invalid 'type' field")
                return False
            if "altText" not in message:
                print("Error: Missing 'altText' field")
                return False
            if "contents" not in message:
                print("Error: Missing 'contents' field")
                return False
            
            # Check bubble structure
            contents = message["contents"]
            if "type" not in contents or contents["type"] != "bubble":
                print("Error: Invalid bubble type")
                return False
            if "size" not in contents:
                print("Error: Missing bubble size")
                return False
            if "body" not in contents:
                print("Error: Missing body")
                return False
            
            print("Flex message validation passed")
            return True
        except Exception as e:
            print(f"Error validating flex message: {e}")
            return False
    
    # Get title from first survey document or use default
    title = "ご来店アンケート"
    if filtered_question_data:
        title = filtered_question_data[0].get("title", title)
    
    # Build body contents based on questions from survey documents
    body_contents = []
    question_counter = 1
    
    for survey_doc in filtered_question_data:
        if "questions" in survey_doc and isinstance(survey_doc["questions"], list):
            for question in survey_doc["questions"]:
                question_text = question.get("questionText", f"Q{question_counter}. 質問{question_counter}")
                # Add Q1, Q2, etc. prefix to the question text
                question_text = f"Q{question_counter}. {question_text}"
                answer_type = int(question.get("answerType", "1"))  # Convert string to int
                
                # Get the actual question ID from the database
                question_id = str(question.get("_id", f"q{question_counter}"))
                
                # Add question text
                body_contents.append({
                    "type": "text",
                    "text": question_text,
                    "weight": "bold",
                    "size": font_size
                })
                
                # Add UI based on answerType
                if answer_type == 1:  # Q1 type - emoji buttons
                    # Validate postback data format
                    postback_data = f"{question_id}=5"
                    if len(postback_data) > 300:  # LINE limit for postback data
                        print(f"Warning: Postback data too long: {postback_data}")
                        postback_data = f"{question_id}=5"[:300]
                    
                    body_contents.append({
                        "type": "box",
                        "layout": "horizontal",
                        "spacing": "sm",
                        "contents": [
                            {
                                "type": "button",
                                "action": {
                                    "type": "postback",
                                    "label": "😊",
                                    "data": postback_data
                                },
                                "style": button_style,
                                "height": "sm"
                            },
                            {
                                "type": "button",
                                "action": {
                                    "type": "postback",
                                    "label": "🙂",
                                    "data": f"{question_id}=4"
                                },
                                "style": button_style,
                                "height": "sm"
                            },
                            {
                                "type": "button",
                                "action": {
                                    "type": "postback",
                                    "label": "😐",
                                    "data": f"{question_id}=3"
                                },
                                "style": button_style,
                                "height": "sm"
                            },
                            {
                                "type": "button",
                                "action": {
                                    "type": "postback",
                                    "label": "🙁",
                                    "data": f"{question_id}=2"
                                },
                                "style": button_style,
                                "height": "sm"
                            }
                        ]
                    })
                elif answer_type == 2:  # Q2 type - yes/no buttons
                    body_contents.append({
                        "type": "box",
                        "layout": "horizontal",
                        "spacing": "sm",
                        "contents": [
                            {
                                "type": "button",
                                "action": {
                                    "type": "postback",
                                    "label": "はい",
                                    "data": f"{question_id}=yes"
                                },
                                "style": "primary",
                                "height": "sm"
                            },
                            {
                                "type": "button",
                                "action": {
                                    "type": "postback",
                                    "label": "いいえ",
                                    "data": f"{question_id}=no"
                                },
                                "style": "secondary",
                                "height": "sm"
                            }
                        ]
                    })
                elif answer_type == 3:  # Q3 type - textarea input
                    body_contents.append({
                        "type": "box",
                        "layout": "vertical",
                        "spacing": "sm",
                        "contents": [
                            {
                                "type": "text",
                                "text": "ご意見・ご要望をお聞かせください",
                                "weight": "bold",
                                "size": font_size,
                                "margin": "md"
                            },
                            {
                                "type": "button",
                                "action": {
                                    "type": "postback",
                                    "label": "テキストを入力",
                                    "data": f"text_input_request={question_id}"
                                },
                                "style": "secondary",
                                "height": "sm",
                                "margin": "sm"
                            }
                        ]
                    })
                
                # Add separator between questions (except for the last one)
                if question_counter < len([q for doc in filtered_question_data for q in doc.get("questions", [])]):
                    body_contents.append({
                        "type": "separator",
                        "margin": gap_size
                    })
                
                question_counter += 1
    
    # If no questions provided, use default content
    if not body_contents:
        body_contents = [
            {
                "type": "text",
                "text": "Q1. 本日の接客はいかがでしたか？",
                "weight": "bold",
                "size": "sm"
            },
            {
                "type": "box",
                "layout": "horizontal",
                "spacing": "sm",
                "contents": [
                    {
                        "type": "button",
                        "action": {
                            "type": "postback",
                            "label": "Excellent",
                            "data": "q1=5"
                        },
                        "style": "secondary",
                        "height": "sm"
                    },
                    {
                        "type": "button",
                        "action": {
                            "type": "postback",
                            "label": "Good",
                            "data": "q1=4"
                        },
                        "style": "secondary",
                        "height": "sm"
                    },
                    {
                        "type": "button",
                        "action": {
                            "type": "postback",
                            "label": "Average",
                            "data": "q1=3"
                        },
                        "style": "secondary",
                        "height": "sm"
                    },
                    {
                        "type": "button",
                        "action": {
                            "type": "postback",
                            "label": "Poor",
                            "data": "q1=2"
                        },
                        "style": "secondary",
                        "height": "sm"
                    },
                    {
                        "type": "button",
                        "action": {
                            "type": "postback",
                            "label": "Very Poor",
                            "data": "q1=1"
                        },
                        "style": "secondary",
                        "height": "sm"
                    }
                ]
            }
        ]
    
    # Validate the flex message before returning
    flex_message = {
        "type": "flex",
        "altText": title,
        "contents": {
            "type": "bubble",
            "size": "mega",  # Changed from "kilo" to "mega" for better compatibility
            "header": {
                "type": "box",
                "layout": "vertical",
                "contents": [
                    {
                        "type": "text",
                        "text": title,
                        "weight": "bold",
                        "size": "md",
                        "color": "#ffffff"
                    }
                ],
                "backgroundColor": header_color
            },
            "body": {
                "type": "box",
                "layout": "vertical",
                "spacing": gap_size,
                "contents": body_contents
            }
        }
    }
    
    # Validate the flex message structure
    validate_flex_message(flex_message)
    
    return flex_message


# Test function to help debug issues
def test_minimal_flex_message():
    """Create a minimal flex message for testing"""
    return {
        "type": "flex",
        "altText": "Test Survey",
        "contents": {
            "type": "bubble",
            "size": "mega",
            "body": {
                "type": "box",
                "layout": "vertical",
                "contents": [
                    {
                        "type": "text",
                        "text": "Q1. Test question?",
                        "weight": "bold",
                        "size": "sm"
                    },
                    {
                        "type": "box",
                        "layout": "horizontal",
                        "spacing": "sm",
                        "contents": [
                            {
                                "type": "button",
                                "action": {
                                    "type": "postback",
                                    "label": "Excellent",
                                    "data": "q1=5"
                                },
                                "style": "secondary",
                                "height": "sm"
                            }
                        ]
                    }
                ]
            }
        }
    } 