import os
from openai import OpenAI

def send_to_openai(prompt):
    """
    Send a prompt to OpenAI and return the response
    
    Args:
        prompt (str): The prompt to send to OpenAI
        
    Returns:
        str: The response from OpenAI
    """
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise ValueError("OPENAI_API_KEY environment variable is not set")
    
    client = OpenAI(api_key=api_key)
    
    try:
        # Send prompt to OpenAI
        response = client.chat.completions.create(
            model='gpt-4o-mini',
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            max_tokens=1000,
            temperature=0.7
        )
        # Extract and return the output text
        return response.choices[0].message.content
        
    except Exception as e:
        print(f"Error calling OpenAI API: {e}")
        return f"申し訳ございませんが、AIの応答を生成できませんでした。エラー: {str(e)}" 