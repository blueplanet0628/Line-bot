from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
import httpx
import os
from dotenv import load_dotenv
from pymongo import MongoClient
import logging
from contextlib import asynccontextmanager
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
from survey_flex_message import get_survey_flex_message, test_minimal_flex_message
from models import survey_response_service, review_service
from openai_service import send_to_openai
import datetime
import asyncio
import time
from typing import Optional

load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# LINE API configuration
LINE_API_TIMEOUT = 30.0  # seconds
LINE_API_MAX_RETRIES = 3
LINE_API_BASE_DELAY = 1.0  # seconds
LINE_API_PUSH_MAX_RETRIES = 2
LINE_API_PUSH_BASE_DELAY = 0.5  # seconds

def cleanup_old_user_states():
    """Remove user states older than 1 hour to prevent memory leaks"""
    current_time = datetime.datetime.now()
    expired_users = []
    
    for user_id, state in user_states.items():
        if "timestamp" in state:
            time_diff = current_time - state["timestamp"]
            if time_diff.total_seconds() > 3600:  # 1 hour
                expired_users.append(user_id)
    
    for user_id in expired_users:
        user_states.pop(user_id, None)
        logger.info(f"Cleaned up expired user state for user: {user_id}")

def cleanup_old_processed_events():
    """Remove processed events older than 5 minutes to prevent memory leaks"""
    current_time = datetime.datetime.now()
    expired_events = []
    
    for event_id, timestamp in processed_events.items():
        time_diff = current_time - timestamp
        if time_diff.total_seconds() > 300:  # 5 minutes
            expired_events.append(event_id)
    
    for event_id in expired_events:
        processed_events.pop(event_id, None)
        logger.debug(f"Cleaned up expired processed event: {event_id}")

def is_duplicate_event(event):
    """Check if an event has already been processed"""
    try:
        # Create a unique event ID based on event properties
        if event["type"] == "message":
            # Use message ID if available, otherwise use timestamp
            message_id = event['message'].get('id', '')
            if message_id:
                event_id = f"{event['source']['userId']}_{message_id}"
            else:
                event_id = f"{event['source']['userId']}_{event['message']['type']}_{event['timestamp']}"
        elif event["type"] == "postback":
            # For postback events, use user ID + postback data + timestamp
            event_id = f"{event['source']['userId']}_{event['postback']['data']}_{event['timestamp']}"
        else:
            event_id = f"{event['source']['userId']}_{event['type']}_{event['timestamp']}"
        
        if event_id in processed_events:
            logger.warning(f"Duplicate event detected: {event_id}")
            return True
        
        # Mark this event as processed
        processed_events[event_id] = datetime.datetime.now()
        logger.debug(f"Marked event as processed: {event_id}")
        return False
    except Exception as e:
        logger.error(f"Error checking duplicate event: {e}")
        return False

def count_total_questions(question_data):
    """
    Count total number of questions in the survey data
    
    Args:
        question_data (list): List of survey documents with questions
        
    Returns:
        int: Total number of questions
    """
    total_questions = 0
    for survey_doc in question_data:
        if "questions" in survey_doc and isinstance(survey_doc["questions"], list):
            total_questions += len(survey_doc["questions"])
    return total_questions

async def send_ai_generated_response(user_id: str, channel_access_token: str, survey_id: str, question_data: list):
    """
    Generate and send an AI response when all questions are answered
    
    Args:
        user_id (str): LINE user ID
        channel_access_token (str): Channel access token
        survey_id (str): Survey ID
        question_data (list): Question data for prompt generation
    """
    try:
        # Generate prompt from survey responses
        prompt = survey_response_service.generate_prompt_from_responses(survey_id, user_id, question_data)
        
        if not prompt:
            logger.error("Failed to generate prompt from survey responses")
            return False
        
        logger.info(f"Generated prompt for OpenAI: {prompt[:200]}...")
        
        # Send to OpenAI
        ai_response = send_to_openai(prompt)
        
        if not ai_response:
            logger.error("Failed to get response from OpenAI")
            return False
        
        logger.info(f"Received AI response: {ai_response[:200]}...")
        
        # Create review based on survey responses
        try:
            await create_review_from_survey(survey_id, user_id, ai_response)
        except Exception as e:
            logger.error(f"Error creating review: {e}")
        
        # Send the AI response to the user
        headers = {
            "Authorization": f"Bearer {channel_access_token}",
            "Content-Type": "application/json"
        }
        
        data = {
            "to": user_id,
            "messages": [
                {
                    "type": "text",
                    "text": ai_response
                }
            ]
        }
        
        response = await send_line_message_with_retry(
            url="https://api.line.me/v2/bot/message/push",
            data=data,
            headers=headers,
            max_retries=LINE_API_PUSH_MAX_RETRIES,
            base_delay=LINE_API_PUSH_BASE_DELAY
        )
        
        if response:
            logger.info("Successfully sent AI-generated response")
            return True
        else:
            logger.error("Failed to send AI-generated response")
            return False
            
    except Exception as e:
        logger.error(f"Error sending AI-generated response: {e}")
        return False

async def create_review_from_survey(survey_id: str, user_id: str, ai_analysis: str):
    """
    Create a review based on survey responses
    
    Args:
        survey_id (str): The survey ID
        user_id (str): The LINE user ID
        ai_analysis (str): The AI-generated analysis
    """
    try:
        # Get user's survey responses
        user_responses = survey_response_service.get_user_responses(survey_id, user_id)
        if not user_responses or not user_responses.responses:
            logger.error("No survey responses found for review creation")
            return
        
        # Get the correct store_id from the survey document
        store_id = survey_response_service.get_store_id_from_survey(survey_id)
        if not store_id:
            logger.error(f"Could not find store ID for survey {survey_id}")
            return
        
        # Calculate average rating from responses
        total_rating = 0
        rating_count = 0
        content_parts = []
        
        for response in user_responses.responses:
            if response["star"] > 0:
                total_rating += response["star"]
                rating_count += 1
            if response["answer"] and response["answer"].strip():
                content_parts.append(response["answer"])
        
        # Calculate average rating
        average_rating = total_rating // rating_count if rating_count > 0 else 3
        
        # Determine review type based on rating
        if average_rating >= 4:
            review_type = "満足"
        elif average_rating >= 3:
            review_type = "普通"
        else:
            review_type = "改善が必要です"
        
        # Combine content from text responses
        content = " ".join(content_parts) if content_parts else "特になし"
        
        # Get current date in Japanese format
        current_date = f"{datetime.datetime.now().strftime('%Y/%m/%d')} 投稿"
        
        # Create review with correct store_id
        review_id = review_service.create_review(
            survey_id=survey_id,
            store_id=store_id,  # Use the correct store_id from survey document
            platform="LINE",
            date=current_date,
            rating=average_rating,
            review_type=review_type,
            content=content,
            ai_analysis=ai_analysis
        )
        
        if review_id:
            logger.info(f"Successfully created review with ID: {review_id}")
        else:
            logger.error("Failed to create review")
            
    except Exception as e:
        logger.error(f"Error creating review from survey: {e}")
        import traceback
        logger.error(f"Full traceback: {traceback.format_exc()}")

def validate_line_message(data):
    """Validate LINE message data before sending"""
    try:
        if not isinstance(data, dict):
            return False, "Data is not a dictionary"
        
        if "replyToken" not in data:
            return False, "Missing replyToken"
        
        if "messages" not in data:
            return False, "Missing messages"
        
        if not isinstance(data["messages"], list):
            return False, "Messages is not a list"
        
        if len(data["messages"]) == 0:
            return False, "Messages list is empty"
        
        # Check each message
        for i, message in enumerate(data["messages"]):
            if not isinstance(message, dict):
                return False, f"Message {i} is not a dictionary"
            
            if "type" not in message:
                return False, f"Message {i} missing type"
            
            # Validate flex messages
            if message["type"] == "flex":
                if "contents" not in message:
                    return False, f"Flex message {i} missing contents"
                if "altText" not in message:
                    return False, f"Flex message {i} missing altText"
            
            # Validate text messages
            elif message["type"] == "text":
                if "text" not in message:
                    return False, f"Text message {i} missing text"
        
        return True, "Valid message"
    except Exception as e:
        return False, f"Validation error: {str(e)}"

async def send_line_message_with_retry(url: str, data: dict, headers: dict, max_retries: int = LINE_API_MAX_RETRIES, base_delay: float = LINE_API_BASE_DELAY) -> Optional[httpx.Response]:
    """
    Send a message to LINE API with exponential backoff retry logic
    """
    for attempt in range(max_retries):
        try:
            async with httpx.AsyncClient(timeout=LINE_API_TIMEOUT) as client:  # Use configured timeout
                response = await client.post(url, json=data, headers=headers)
                response.raise_for_status()
                logger.info(f"Successfully sent message to LINE API (attempt {attempt + 1})")
                return response
                
        except httpx.ConnectTimeout as e:
            logger.warning(f"Connection timeout on attempt {attempt + 1}/{max_retries}: {e}")
            if attempt < max_retries - 1:
                delay = base_delay * (2 ** attempt)  # Exponential backoff
                logger.info(f"Retrying in {delay} seconds...")
                await asyncio.sleep(delay)
            else:
                logger.error(f"Failed to send message after {max_retries} attempts due to connection timeout")
                return None
                
        except httpx.ReadTimeout as e:
            logger.warning(f"Read timeout on attempt {attempt + 1}/{max_retries}: {e}")
            if attempt < max_retries - 1:
                delay = base_delay * (2 ** attempt)
                logger.info(f"Retrying in {delay} seconds...")
                await asyncio.sleep(delay)
            else:
                logger.error(f"Failed to send message after {max_retries} attempts due to read timeout")
                return None
                
        except httpx.HTTPStatusError as e:
            logger.error(f"HTTP error on attempt {attempt + 1}: {e.response.status_code} - {e.response.text}")
            # Check if it's an invalid reply token error
            if e.response.status_code == 400 and "Invalid reply token" in e.response.text:
                logger.warning("Invalid reply token detected - this is expected for expired tokens")
                return {"error": "invalid_reply_token", "status_code": 400}
            # Don't retry on HTTP errors (4xx, 5xx) as they're likely permanent
            return None
            
        except Exception as e:
            logger.error(f"Unexpected error on attempt {attempt + 1}: {e}")
            if attempt < max_retries - 1:
                delay = base_delay * (2 ** attempt)
                logger.info(f"Retrying in {delay} seconds...")
                await asyncio.sleep(delay)
            else:
                logger.error(f"Failed to send message after {max_retries} attempts due to unexpected error")
                return None
    
    return None

async def send_fallback_message(user_id: str, channel_access_token: str, message: str) -> bool:
    """
    Send a fallback message using LINE's push message API when reply token is not available
    """
    try:
        headers = {
            "Authorization": f"Bearer {channel_access_token}",
            "Content-Type": "application/json"
        }
        
        data = {
            "to": user_id,
            "messages": [
                {
                    "type": "text",
                    "text": message
                }
            ]
        }
        
        response = await send_line_message_with_retry(
            url="https://api.line.me/v2/bot/message/push",
            data=data,
            headers=headers,
            max_retries=LINE_API_PUSH_MAX_RETRIES,
            base_delay=LINE_API_PUSH_BASE_DELAY
        )
        
        return response is not None
        
    except Exception as e:
        logger.error(f"Failed to send fallback message: {e}")
        return False

# Global variables
client = None
db = None
survey_data_cache = []  # Cache for survey data
linebotIds = []  # Cache for LINE Bot IDs
user_states = {}  # Track user states for text input
processed_events = {}  # Track processed events to prevent duplicates
CHANNEL_ACCESS_TOKEN = os.getenv("CHANNEL_ACCESS_TOKEN")
LIFF_URL = os.getenv("LIFF_URL")
MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017/mydatabase")


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    global client, db
    try:
        # Connect to MongoDB
        client = MongoClient(MONGODB_URI)
        db = client.mydatabase  # You can change the database name as needed
        
        # Test the connection
        client.admin.command('ping')
        logger.info("Successfully connected to MongoDB")
        
    except Exception as e:
        logger.error(f"Failed to connect to MongoDB: {e}")
    
    yield
    
    # Shutdown
    if client:
        client.close()
        logger.info("MongoDB connection closed")

app = FastAPI(lifespan=lifespan)

templates = Jinja2Templates(directory="backend/templates")


@app.get("/survey-data")
async def get_survey_data():
    """Endpoint to get the fetched survey data"""
    return JSONResponse(content={
        "count": len(survey_data_cache),
        "data": survey_data_cache
    })

@app.get("/collections")
async def get_collections():
    """Get all collections in the database"""
    try:
        if db is not None:
            collections = db.list_collection_names()
            return {"collections": collections}
        else:
            return {"error": "Database connection not available"}
    except Exception as e:
        return {"error": str(e)}

@app.post("/migrate-survey-responses")
async def migrate_survey_responses():
    """Migrate existing survey responses to include storeId"""
    try:
        if db is not None:
            migrated_count = survey_response_service.migrate_existing_responses()
            return {"status": "success", "migrated_count": migrated_count}
        else:
            return {"error": "Database connection not available"}
    except Exception as e:
        return {"error": str(e)}

@app.get("/migration-status")
async def get_migration_status():
    """Get status of survey responses migration"""
    try:
        if db is not None:
            status = survey_response_service.get_migration_status()
            return status
        else:
            return {"error": "Database connection not available"}
    except Exception as e:
        return {"error": str(e)}

@app.get("/duplicate-detection-status")
async def get_duplicate_detection_status():
    """Get status of duplicate event detection"""
    try:
        current_time = datetime.datetime.now()
        active_events = {}
        
        for event_id, timestamp in processed_events.items():
            time_diff = current_time - timestamp
            if time_diff.total_seconds() <= 300:  # Only show events from last 5 minutes
                active_events[event_id] = {
                    "timestamp": timestamp.isoformat(),
                    "age_seconds": time_diff.total_seconds()
                }
        
        return {
            "total_processed_events": len(processed_events),
            "active_events_last_5min": len(active_events),
            "active_events": active_events,
            "user_states_count": len(user_states)
        }
    except Exception as e:
        return {"error": str(e)}


@app.get("/survey-ui", response_class=HTMLResponse)
async def survey_ui(request: Request):
    return templates.TemplateResponse("survey_ui.html", {"request": request})

@app.post("/webhook")
async def webhook(req: Request):
    """
    LINE webhook endpoint for handling survey responses.
    
    Note: LINE reply tokens expire after 30 seconds and can only be used once.
    If a reply token is invalid, the system automatically falls back to push messages.
    """
    # Clean up old user states and processed events
    cleanup_old_user_states()
    cleanup_old_processed_events()
    
    body = await req.json()
    events = body.get("events", [])
    destination = body.get("destination", "")
    
    # Get the channel access token, surveyId, and userId for this destination
    channel_access_token = None
    surveyId = None
    userId = None
    try:
        if db is not None:
            # Find the linebotId document where accessUserId matches the destination
            linebot_doc = db.linebotids.find_one({"accessUserId": destination})
            if linebot_doc and "channelToken" in linebot_doc:
                channel_access_token = linebot_doc["channelToken"]
                surveyId = linebot_doc.get("surveyId")
                userId = linebot_doc.get("userId")
                logger.info(f"Found channel token for destination: {destination}, surveyId: {surveyId}, userId: {userId}")
            else:
                logger.error(f"No channel token found for destination: {destination}")
                return JSONResponse(content={"error": "Channel token not found"}, status_code=400)
        else:
            logger.error("Database connection not available")
            return JSONResponse(content={"error": "Database connection not available"}, status_code=500)
    except Exception as e:
        logger.error(f"Error getting channel token: {e}")
        return JSONResponse(content={"error": "Failed to get channel token"}, status_code=500)
    
    # Get filtered survey data based on surveyId and userId
    filtered_survey_data = []
    filtered_question_data = []
    try:
        if db is not None and surveyId and userId:
            # Filter survey_collection where store matches surveyId
            survey_collection = db.surveyuis
            filtered_survey_data = list(survey_collection.find({"userId": userId}))
            logger.info(f"Found {len(filtered_survey_data)} survey records for userId: {filtered_survey_data}")
            
            # Filter question_collection where userId matches userId
            question_collection = db.surveys
            filtered_question_data = list(question_collection.find({"_id": surveyId}))
            logger.info(f"Found {len(filtered_question_data)} question records for surveyId: {filtered_question_data}")
        else:
            logger.warning("Missing surveyId or userId for filtering")
    except Exception as e:
        logger.error(f"Error filtering survey data: {e}")
    
    for event in events:
        # Check for duplicate events
        if is_duplicate_event(event):
            logger.info(f"Skipping duplicate event: {event.get('type', 'unknown')}")
            continue

        if event["type"] == "message" and event["message"]["type"] == "text":
            reply_token = event["replyToken"]
            user_text = event["message"]["text"]
            user_id = event["source"]["userId"]
            # Check if user is waiting for text input
            user_state = user_states.get(user_id, {})
            
            if user_state.get("waiting_for_text"):
                # User is responding to a text input question
                question_id = user_state["question_id"]
                
                try:
                    if db is not None and surveyId and userId:
                        # Use the SurveyResponse service to store the text response
                        # For text responses, we'll use star=0 since it's not a rating
                        success = survey_response_service.create_or_update_response(
                            survey_id=surveyId,  # Using surveyId as survey_id
                            line_user_id=user_id,
                            question_id=question_id,
                            answer=user_text,
                            star=0  # Text responses don't have star ratings
                        )
                        
                        if success:
                            logger.info(f"Stored text response for question {question_id}: {surveyId}")
                            
                            # Check if all questions are answered
                            total_questions = count_total_questions(filtered_question_data)
                            all_answered = survey_response_service.check_all_questions_answered(
                                survey_id=surveyId,
                                line_user_id=user_id,
                                total_questions=total_questions
                            )
                            
                            if all_answered:
                                logger.info(f"All questions answered for user {user_id}. Generating AI response.")
                                # Send AI-generated response
                                await send_ai_generated_response(
                                    user_id=user_id,
                                    channel_access_token=channel_access_token,
                                    survey_id=surveyId,
                                    question_data=filtered_question_data
                                )
                        else:
                            logger.error(f"Failed to store text response for question {question_id}")
                        
                        # Clear user state
                        user_states.pop(user_id, None)
                        
                        # Send confirmation for text response
                        headers = {
                            "Authorization": f"Bearer {channel_access_token}",
                            "Content-Type": "application/json"
                        }
                        
                        data = {
                            "replyToken": reply_token,
                            "messages": [
                                {
                                    "type": "text",
                                    "text": "テキスト回答を記録しました。ありがとうございます！"
                                }
                            ]
                        }
                        
                        response = await send_line_message_with_retry(
                            url="https://api.line.me/v2/bot/message/reply",
                            data=data,
                            headers=headers
                        )
                        
                        if response and isinstance(response, dict) and response.get("error") == "invalid_reply_token":
                            logger.info("Reply token invalid, using push message instead")
                            # Use push message when reply token is invalid
                            await send_fallback_message(
                                user_id=user_id,
                                channel_access_token=channel_access_token,
                                message="テキスト回答を記録しました。ありがとうございます！"
                            )
                        elif response:
                            logger.info(f"Successfully sent confirmation for text response")
                        else:
                            logger.error(f"Failed to send confirmation for text response after retries")
                            # Try fallback message using push API
                            await send_fallback_message(
                                user_id=user_id,
                                channel_access_token=channel_access_token,
                                message="テキスト回答を記録しました。ありがとうございます！"
                            )
                        
                        continue  # Skip sending the survey flex message
                        
                except Exception as e:
                    logger.error(f"Error storing text response: {e}")
                    # Clear user state on error
                    user_states.pop(user_id, None)
                    # Continue to send survey flex message if storing fails
            
            # If not a text response or storing failed, send the survey flex message
            headers = {
                "Authorization": f"Bearer {channel_access_token}",
                "Content-Type": "application/json"
            }
            data = {
                "replyToken": reply_token,
                "messages": [
                    get_survey_flex_message(filtered_question_data, filtered_survey_data)
                ]
            }
            
            # Debug: Use minimal test message if needed
            # Uncomment the next line to test with minimal message
            
            # Log the flex message structure for debugging
            
            # Validate message before sending
            is_valid, validation_message = validate_line_message(data)
            if not is_valid:
                logger.error(f"Invalid message structure: {validation_message}")
                logger.error(f"Message data: {data}")
                return JSONResponse(content={"error": "Invalid message structure"}, status_code=400)
            
            response = await send_line_message_with_retry(
                url="https://api.line.me/v2/bot/message/reply",
                data=data,
                headers=headers
            )
            
            if response and isinstance(response, dict) and response.get("error") == "invalid_reply_token":
                logger.info("Reply token invalid, using push message instead")
                # Use push message when reply token is invalid
                await send_fallback_message(
                    user_id=user_id,
                    channel_access_token=channel_access_token,
                    message="アンケートにご協力いただき、ありがとうございます。回答を記録しました。"
                )
            elif response:
                logger.info(f"Successfully sent flex message to LINE API")
            else:
                logger.error(f"Failed to send flex message to LINE API after retries")
                # Try fallback message with survey link or simple text
                await send_fallback_message(
                    user_id=user_id,
                    channel_access_token=channel_access_token,
                    message="アンケートにご協力いただき、ありがとうございます。回答を記録しました。"
                )
        
        elif event["type"] == "postback":
            reply_token = event["replyToken"]
            postback_data = event["postback"]["data"]
            
            # Handle text input requests
            if postback_data.startswith("text_input_request="):
                question_id = postback_data.split("=")[1]
                user_id = event["source"]["userId"]
                
                # Set user state to indicate they're waiting for text input
                user_states[user_id] = {
                    "waiting_for_text": True,
                    "question_id": question_id,
                    "timestamp": datetime.datetime.now()
                }
                
                # Send a text message asking for input
                headers = {
                    "Authorization": f"Bearer {channel_access_token}",
                    "Content-Type": "application/json"
                }
                
                # Create a text message that prompts for input
                data = {
                    "replyToken": reply_token,
                    "messages": [
                        {
                            "type": "text",
                            "text": f"ご意見・ご要望をテキストで入力してください。"
                        }
                    ]
                }
                
                response = await send_line_message_with_retry(
                    url="https://api.line.me/v2/bot/message/reply",
                    data=data,
                    headers=headers
                )
                
                if response and isinstance(response, dict) and response.get("error") == "invalid_reply_token":
                    logger.info("Reply token invalid, using push message instead")
                    # Use push message when reply token is invalid
                    await send_fallback_message(
                        user_id=user_id,
                        channel_access_token=channel_access_token,
                        message="ご意見・ご要望をテキストで入力してください。"
                    )
                elif response:
                    logger.info(f"Successfully sent text input prompt for question {question_id}")
                else:
                    logger.error(f"Failed to send text input prompt for question {question_id} after retries")
                    # Try fallback message
                    await send_fallback_message(
                        user_id=user_id,
                        channel_access_token=channel_access_token,
                        message="ご意見・ご要望をテキストで入力してください。"
                    )
            
            # Handle regular survey responses (q1=5, q2=yes, etc.)
            elif "=" in postback_data:
                question_id, answer = postback_data.split("=", 1)
                user_id = event["source"]["userId"]
                
                # Store the response in database using SurveyResponse model
                try:
                    if db is not None and surveyId and userId:
                        # Determine star rating based on answer type
                        star = 0
                        if answer.isdigit():
                            # For numeric answers (1-5), use as star rating
                            star = int(answer)
                        elif answer in ["yes", "no"]:
                            # For yes/no answers, convert to star rating
                            star = 5 if answer == "yes" else 1
                        
                        # Use the SurveyResponse service to store the response
                        success = survey_response_service.create_or_update_response(
                            survey_id=surveyId,  # Using surveyId as survey_id
                            line_user_id=user_id,
                            question_id=question_id,
                            answer=answer,
                            star=star
                        )
                        
                        if success:
                            logger.info(f"Stored survey response for question {question_id}: {answer} (star: {star})")
                            
                            # Check if all questions are answered
                            total_questions = count_total_questions(filtered_question_data)
                            all_answered = survey_response_service.check_all_questions_answered(
                                survey_id=surveyId,
                                line_user_id=user_id,
                                total_questions=total_questions
                            )
                            
                            if all_answered:
                                logger.info(f"All questions answered for user {user_id}. Generating AI response.")
                                # Send AI-generated response
                                await send_ai_generated_response(
                                    user_id=user_id,
                                    channel_access_token=channel_access_token,
                                    survey_id=surveyId,
                                    question_data=filtered_question_data
                                )
                        else:
                            logger.error(f"Failed to store survey response for question {question_id}")
                        
                        # Send confirmation message
                        headers = {
                            "Authorization": f"Bearer {channel_access_token}",
                            "Content-Type": "application/json"
                        }
                        
                        data = {
                            "replyToken": reply_token,
                            "messages": [
                                {
                                    "type": "text",
                                    "text": f"回答を記録しました。ありがとうございます！"
                                }
                            ]
                        }
                        
                        # Validate message before sending
                        is_valid, validation_message = validate_line_message(data)
                        if not is_valid:
                            logger.error(f"Invalid confirmation message: {validation_message}")
                            logger.error(f"Message data: {data}")
                        else:
                            response = await send_line_message_with_retry(
                                url="https://api.line.me/v2/bot/message/reply",
                                data=data,
                                headers=headers
                            )
                            
                            if response and isinstance(response, dict) and response.get("error") == "invalid_reply_token":
                                logger.info("Reply token invalid, using push message instead")
                                # Use push message when reply token is invalid
                                await send_fallback_message(
                                    user_id=user_id,
                                    channel_access_token=channel_access_token,
                                    message="回答を記録しました。ありがとうございます！"
                                )
                            elif response:
                                logger.info(f"Successfully sent confirmation for question {question_id}")
                            else:
                                logger.error(f"Failed to send confirmation for question {question_id} after retries")
                                # Try fallback message using push API
                                await send_fallback_message(
                                    user_id=user_id,
                                    channel_access_token=channel_access_token,
                                    message="回答を記録しました。ありがとうございます！"
                                )
                    else:
                        logger.warning("Missing surveyId or userId for storing response")
                except Exception as e:
                    logger.error(f"Error storing survey response: {e}")

    return JSONResponse(content={"status": "ok"})
