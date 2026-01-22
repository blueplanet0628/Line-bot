# OpenAI Integration for LINE Bot Survey Responses

This document describes the new OpenAI integration feature that automatically generates personalized responses when users complete all survey questions.

## Overview

When a user answers all questions in a LINE bot survey, the system now:

1. **Tracks Survey Progress**: Monitors which questions have been answered
2. **Generates AI Prompt**: Creates a contextual prompt from the user's responses
3. **Calls OpenAI API**: Sends the prompt to generate a personalized response
4. **Sends AI Response**: Delivers the AI-generated message back to the user

## How It Works

### 1. Survey Response Tracking

The system tracks survey responses in MongoDB using the `SurveyResponse` model:

```python
# Each response is stored with:
- survey_id: The survey identifier
- line_user_id: The LINE user's ID
- question_id: The specific question answered
- answer: The user's response
- star: Rating value (1-5 for ratings, 0 for text)
```

### 2. Completion Detection

After each response is stored, the system checks if all questions are answered:

```python
total_questions = count_total_questions(filtered_question_data)
all_answered = survey_response_service.check_all_questions_answered(
    survey_id=surveyId,
    line_user_id=user_id,
    total_questions=total_questions
)
```

### 3. Prompt Generation

When all questions are answered, a contextual prompt is generated:

```python
prompt = survey_response_service.generate_prompt_from_responses(
    survey_id, user_id, question_data
)
```

The prompt includes:
- All questions and their answers
- Formatted responses (emojis for ratings, text for comments)
- Instructions for generating a warm, appreciative response

### 4. AI Response Generation

The prompt is sent to OpenAI's GPT-4o-mini model:

```python
ai_response = send_to_openai(prompt)
```

### 5. Response Delivery

The AI-generated response is sent to the user via LINE's push message API.

## Configuration

### Environment Variables

Add the following to your `.env` file:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### Dependencies

The `openai` package has been added to `requirements.txt`:

```
openai
```

## File Changes

### Modified Files

1. **`openai_service.py`**
   - Fixed OpenAI API call to use `chat.completions.create()`
   - Added proper error handling
   - Added parameter validation

2. **`models.py`**
   - Added `check_all_questions_answered()` method
   - Added `generate_prompt_from_responses()` method
   - Enhanced prompt formatting with emojis and proper Japanese text

3. **`main.py`**
   - Added OpenAI import
   - Added `count_total_questions()` helper function
   - Added `send_ai_generated_response()` function
   - Modified webhook to check completion and send AI responses

4. **`requirements.txt`**
   - Added `openai` dependency

### New Files

1. **`test_openai_integration.py`**
   - Test script to verify OpenAI integration
   - Tests API connection and prompt generation

## Usage Example

When a user completes a survey with these responses:

1. **Q1: 本日の接客はいかがでしたか？** → 😊 (5/5)
2. **Q2: また来店したいと思いますか？** → はい
3. **Q3: ご意見・ご要望をお聞かせください** → とても良いサービスでした

The system generates a prompt like:

```
以下のアンケート回答に基づいて、お客様への適切な返答を生成してください。

Q: 本日の接客はいかがでしたか？
A: 😊 (5/5)

Q: また来店したいと思いますか？
A: はい

Q: ご意見・ご要望をお聞かせください
A: とても良いサービスでした

上記の回答を踏まえて、お客様への感謝の気持ちと今後の改善への取り組みを伝える、温かみのある返答を日本語で作成してください。
```

And sends the AI-generated response to the user.

## Testing

Run the test script to verify the integration:

```bash
python test_openai_integration.py
```

## Error Handling

The system includes comprehensive error handling:

- **API Key Missing**: Validates OpenAI API key is set
- **API Failures**: Catches and logs OpenAI API errors
- **Database Errors**: Handles MongoDB connection issues
- **LINE API Errors**: Retries failed message sends
- **Fallback Messages**: Sends simple text if AI generation fails

## Logging

The system logs key events:

- Survey response storage
- Completion detection
- Prompt generation
- OpenAI API calls
- AI response delivery

Check the logs to monitor the integration's performance.

## Security Considerations

- OpenAI API key is stored in environment variables
- No sensitive data is logged
- API responses are validated before sending
- Error messages don't expose internal details

## Future Enhancements

Potential improvements:

1. **Response Templates**: Pre-defined response templates for different scenarios
2. **Sentiment Analysis**: Analyze user sentiment to adjust response tone
3. **Multi-language Support**: Support for different languages
4. **Response Caching**: Cache similar responses to reduce API calls
5. **A/B Testing**: Test different prompt formats for better responses 