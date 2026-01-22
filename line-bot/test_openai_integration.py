#!/usr/bin/env python3
"""
Test script for OpenAI integration with LINE bot survey responses
"""

import os
from dotenv import load_dotenv
from openai_service import send_to_openai
from models import survey_response_service

load_dotenv()

def test_openai_connection():
    """Test if OpenAI API is working"""
    try:
        test_prompt = "こんにちは、テストメッセージです。"
        response = send_to_openai(test_prompt)
        print(f"OpenAI test response: {response}")
        return True
    except Exception as e:
        print(f"OpenAI test failed: {e}")
        return False

def test_prompt_generation():
    """Test prompt generation from survey responses"""
    try:
        # Mock survey data
        mock_question_data = [
            {
                "questions": [
                    {"_id": "q1", "questionText": "本日の接客はいかがでしたか？"},
                    {"_id": "q2", "questionText": "また来店したいと思いますか？"},
                    {"_id": "q3", "questionText": "ご意見・ご要望をお聞かせください"}
                ]
            }
        ]
        
        # Mock user responses
        mock_responses = [
            {"questionId": "q1", "answer": "5", "star": 5},
            {"questionId": "q2", "answer": "yes", "star": 5},
            {"questionId": "q3", "answer": "とても良いサービスでした", "star": 0}
        ]
        
        # Create a mock survey response
        from models import SurveyResponse
        mock_survey_response = SurveyResponse("test_survey", "test_user", mock_responses)
        
        # Test prompt generation
        prompt = survey_response_service.generate_prompt_from_responses(
            "test_survey", "test_user", mock_question_data
        )
        
        print(f"Generated prompt: {prompt}")
        return True
        
    except Exception as e:
        print(f"Prompt generation test failed: {e}")
        return False

if __name__ == "__main__":
    print("Testing OpenAI integration...")
    
    # Test OpenAI connection
    print("\n1. Testing OpenAI connection...")
    openai_ok = test_openai_connection()
    
    # Test prompt generation
    print("\n2. Testing prompt generation...")
    prompt_ok = test_prompt_generation()
    
    if openai_ok and prompt_ok:
        print("\n✅ All tests passed! OpenAI integration is working correctly.")
    else:
        print("\n❌ Some tests failed. Please check the configuration.") 