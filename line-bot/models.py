from pymongo import MongoClient
from datetime import datetime
from typing import List, Optional
import os
from bson import ObjectId

# MongoDB connection
MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017/mydatabase")
client = MongoClient(MONGODB_URI)
db = client.mydatabase

class SurveyResponse:
    """
    SurveyResponse model for storing survey responses
    """
    
    def __init__(self, survey_id: str, line_user_id: str, store_id: str, responses: Optional[List[dict]] = None):
        self.survey = survey_id
        self.lineUserId = line_user_id
        self.storeId = store_id
        self.responses = responses or []
        self.createdAt = datetime.now()
    
    def add_response(self, question_id: str, answer: str, star: int):
        """
        Add a response to the survey
        """
        response = {
            "questionId": question_id,
            "answer": answer,
            "star": star
        }
        self.responses.append(response)
    
    def to_dict(self):
        """
        Convert to dictionary for MongoDB storage
        """
        return {
            "survey": self.survey,
            "lineUserId": self.lineUserId,
            "storeId": self.storeId,
            "responses": self.responses,
            "createdAt": self.createdAt
        }
    
    @classmethod
    def from_dict(cls, data: dict):
        """
        Create SurveyResponse instance from dictionary
        """
        instance = cls(
            survey_id=data["survey"],
            line_user_id=data["lineUserId"],
            store_id=data.get("storeId", ""),
            responses=data.get("responses", [])
        )
        instance.createdAt = data.get("createdAt", datetime.now())
        return instance

class SurveyResponseService:
    """
    Service class for handling SurveyResponse operations
    """
    
    def __init__(self):
        self.collection = db.surveyResponses
    
    def check_question_response_exists(self, survey_id: str, line_user_id: str, question_id: str):
        """
        Check if a specific question response already exists
        """
        try:
            response = self.collection.find_one({
                "survey": survey_id,
                "lineUserId": line_user_id,
                "responses.questionId": question_id
            })
            return response is not None
        except Exception as e:
            print(f"Error checking if question response exists: {e}")
            return False
    
    def create_or_update_response(self, survey_id: str, line_user_id: str, question_id: str, answer: str, star: int = 0, store_id: str = None):
        """
        Create a new survey response or update existing one
        """
        print(f"Creating/updating response for survey: {survey_id}, user: {line_user_id}, question: {question_id}, answer: {answer}, star: {star}")
        try:
            # If store_id is not provided, get it from the survey document
            if store_id is None:
                store_id = self.get_store_id_from_survey(survey_id)
            
            # Check if response already exists for this survey and user
            existing_response = self.collection.find_one({
                "survey": survey_id,
                "lineUserId": line_user_id
            })
            
            print(f"Existing response found: {existing_response is not None}")
            
            if existing_response:
                print(f"Updating existing response with ID: {existing_response['_id']}")
                # Update existing response
                # Check if this question already has a response
                question_exists = False
                for response in existing_response["responses"]:
                    if response["questionId"] == question_id:
                        # Check if the answer is the same to avoid unnecessary updates
                        if response["answer"] == answer and response["star"] == star:
                            print(f"Question response unchanged, skipping update: {response}")
                            return True  # Return True since the response is already correct
                        
                        # Update existing question response
                        response["answer"] = answer
                        response["star"] = star
                        question_exists = True
                        print(f"Updated existing question response: {response}")
                        break
                
                if not question_exists:
                    # Add new question response
                    new_response = {
                        "questionId": question_id,
                        "answer": answer,
                        "star": star
                    }
                    existing_response["responses"].append(new_response)
                    print(f"Added new question response: {new_response}")
                
                # Update in database
                result = self.collection.update_one(
                    {"_id": existing_response["_id"]},
                    {"$set": {"responses": existing_response["responses"]}}
                )
                
                print(f"Update result - matched: {result.matched_count}, modified: {result.modified_count}")
                return result.modified_count > 0 or result.matched_count > 0
            else:
                print("Creating new survey response")
                # Create new response
                survey_response = SurveyResponse(survey_id, line_user_id, store_id)
                survey_response.add_response(question_id, answer, star)
                
                response_dict = survey_response.to_dict()
                print(f"Inserting new response: {response_dict}")
                
                result = self.collection.insert_one(response_dict)
                print(f"Insert result - inserted ID: {result.inserted_id}")
                return result.inserted_id is not None
                
        except Exception as e:
            print(f"Error creating/updating survey response: {e}")
            import traceback
            print(f"Full traceback: {traceback.format_exc()}")
            return False
    
    def get_user_responses(self, survey_id: str, line_user_id: str):
        """
        Get all responses for a specific user and survey
        """
        try:
            response = self.collection.find_one({
                "survey": survey_id,
                "lineUserId": line_user_id
            })
            return SurveyResponse.from_dict(response) if response else None
        except Exception as e:
            print(f"Error getting user responses: {e}")
            return None
    
    def get_survey_responses(self, survey_id: str):
        """
        Get all responses for a specific survey
        """
        try:
            responses = self.collection.find({"survey": survey_id})
            return [SurveyResponse.from_dict(response) for response in responses]
        except Exception as e:
            print(f"Error getting survey responses: {e}")
            return []
    
    def get_store_responses(self, store_id: str):
        """
        Get all responses for a specific store
        """
        try:
            responses = self.collection.find({"storeId": store_id})
            return [SurveyResponse.from_dict(response) for response in responses]
        except Exception as e:
            print(f"Error getting store responses: {e}")
            return []
    
    def migrate_existing_responses(self):
        """
        Migrate existing survey responses to include storeId
        """
        try:
            # Find all responses that don't have storeId
            responses_without_store = self.collection.find({"storeId": {"$exists": False}})
            migrated_count = 0
            
            for response in responses_without_store:
                survey_id = response.get("survey")
                if survey_id:
                    store_id = self.get_store_id_from_survey(survey_id)
                    if store_id:
                        # Update the response with storeId
                        result = self.collection.update_one(
                            {"_id": response["_id"]},
                            {"$set": {"storeId": store_id}}
                        )
                        if result.modified_count > 0:
                            migrated_count += 1
                            print(f"Migrated response {response['_id']} with storeId: {store_id}")
            
            print(f"Migration completed. {migrated_count} responses updated.")
            return migrated_count
        except Exception as e:
            print(f"Error migrating existing responses: {e}")
            return 0
    
    def get_migration_status(self):
        """
        Get status of survey responses migration
        """
        try:
            total_responses = self.collection.count_documents({})
            responses_with_store = self.collection.count_documents({"storeId": {"$exists": True}})
            responses_without_store = self.collection.count_documents({"storeId": {"$exists": False}})
            
            return {
                "total_responses": total_responses,
                "responses_with_store": responses_with_store,
                "responses_without_store": responses_without_store,
                "migration_percentage": (responses_with_store / total_responses * 100) if total_responses > 0 else 0
            }
        except Exception as e:
            print(f"Error getting migration status: {e}")
            return {"error": str(e)}
    
    def check_all_questions_answered(self, survey_id: str, line_user_id: str, total_questions: int):
        """
        Check if all questions for a survey have been answered by a user
        
        Args:
            survey_id (str): The survey ID
            line_user_id (str): The LINE user ID
            total_questions (int): Total number of questions in the survey
            
        Returns:
            bool: True if all questions are answered, False otherwise
        """
        try:
            user_response = self.get_user_responses(survey_id, line_user_id)
            if user_response and user_response.responses:
                return len(user_response.responses) >= total_questions
            return False
        except Exception as e:
            print(f"Error checking if all questions answered: {e}")
            return False
    
    def generate_prompt_from_responses(self, survey_id: str, line_user_id: str, question_data: list):
        """
        Generate a prompt from survey responses for OpenAI
        
        Args:
            survey_id (str): The survey ID
            line_user_id (str): The LINE user ID
            question_data (list): List of question data from the survey
            
        Returns:
            str: Generated prompt for OpenAI
        """
        try:
            user_response = self.get_user_responses(survey_id, line_user_id)
            if not user_response or not user_response.responses:
                return ""
            
            # Create a mapping of question IDs to question text
            question_map = {}
            for survey_doc in question_data:
                if "questions" in survey_doc and isinstance(survey_doc["questions"], list):
                    for question in survey_doc["questions"]:
                        question_id = str(question.get("_id", ""))
                        question_text = question.get("questionText", "")
                        question_map[question_id] = question_text
            
            # Build the prompt
            prompt_parts = ["以下のアンケート回答に基づいて、お客様への適切な返答を生成してください。\n\n"]
            
            for response in user_response.responses:
                question_id = response["questionId"]
                answer = response["answer"]
                star = response["star"]
                
                # Get question text from the map
                question_text = question_map.get(question_id, f"質問{question_id}")
                
                # Format the answer based on type
                if star > 0:
                    # Rating question
                    star_emoji = "😊" if star >= 4 else "🙂" if star >= 3 else "😐" if star >= 2 else "🙁"
                    formatted_answer = f"{star_emoji} ({star}/5)"
                elif answer.lower() in ["yes", "no"]:
                    # Yes/No question
                    formatted_answer = "はい" if answer.lower() == "yes" else "いいえ"
                else:
                    # Text answer
                    formatted_answer = answer
                
                prompt_parts.append(f"Q: {question_text}")
                prompt_parts.append(f"A: {formatted_answer}\n")
            
            prompt_parts.append("\n上記の回答を踏まえて、お客様への感謝の気持ちと今後の改善への取り組みを伝える、温かみのある返答を日本語で作成してください。")
            
            return "".join(prompt_parts)
            
        except Exception as e:
            print(f"Error generating prompt from responses: {e}")
            return ""

    def get_store_id_from_survey(self, survey_id: str) -> str:
        """
        Get store ID from survey document
        """
        try:
            survey_doc = db.surveys.find_one({"_id": survey_id})
            if survey_doc and "store" in survey_doc:
                return survey_doc["store"]
            else:
                print(f"Warning: Could not find store ID for survey {survey_id}")
                return ""
        except Exception as e:
            print(f"Error getting store ID from survey: {e}")
            return ""
    
    def get_store_id_from_response(self, survey_id: str, line_user_id: str) -> str:
        """
        Get store ID from existing survey response
        """
        try:
            response = self.get_user_responses(survey_id, line_user_id)
            if response and hasattr(response, 'storeId'):
                return response.storeId
            else:
                # Fallback to getting from survey document
                return self.get_store_id_from_survey(survey_id)
        except Exception as e:
            print(f"Error getting store ID from response: {e}")
            return ""

class Review:
    """
    Review model for storing review data
    """
    
    def __init__(self, survey_id: str, store_id: str, platform: str, date: str, 
                 rating: int, review_type: str, content: str, ai_analysis: str = ""):
        self.surveyId = ObjectId(survey_id) if isinstance(survey_id, str) else survey_id
        self.storeId = ObjectId(store_id) if isinstance(store_id, str) else store_id
        self.platform = platform
        self.date = date
        self.rating = rating
        self.type = review_type
        self.content = content
        self.aiAnalysis = ai_analysis
        self.createdAt = datetime.now()
    
    def to_dict(self):
        """
        Convert to dictionary for MongoDB storage
        """
        return {
            "surveyId": self.surveyId,
            "storeId": self.storeId,
            "platform": self.platform,
            "date": self.date,
            "rating": self.rating,
            "type": self.type,
            "content": self.content,
            "aiAnalysis": self.aiAnalysis,
            "createdAt": self.createdAt
        }
    
    @classmethod
    def from_dict(cls, data: dict):
        """
        Create Review instance from dictionary
        """
        instance = cls(
            survey_id=data["surveyId"],
            store_id=data["storeId"],
            platform=data["platform"],
            date=data["date"],
            rating=data["rating"],
            review_type=data["type"],
            content=data["content"],
            ai_analysis=data.get("aiAnalysis", "")
        )
        instance.createdAt = data.get("createdAt", datetime.now())
        return instance

class ReviewService:
    """
    Service class for handling Review operations
    """
    
    def __init__(self):
        self.collection = db.reviews
    
    def create_review(self, survey_id: str, store_id: str, platform: str, date: str, 
                     rating: int, review_type: str, content: str, ai_analysis: str = ""):
        """
        Create a new review
        """
        try:
            review = Review(survey_id, store_id, platform, date, rating, review_type, content, ai_analysis)
            review_dict = review.to_dict()
            
            print(f"Creating new review: {review_dict}")
            result = self.collection.insert_one(review_dict)
            print(f"Review created with ID: {result.inserted_id}")
            
            return result.inserted_id
        except Exception as e:
            print(f"Error creating review: {e}")
            import traceback
            print(f"Full traceback: {traceback.format_exc()}")
            return None
    
    def get_reviews_by_survey(self, survey_id: str):
        """
        Get all reviews for a specific survey
        """
        try:
            survey_object_id = ObjectId(survey_id) if isinstance(survey_id, str) else survey_id
            reviews = self.collection.find({"surveyId": survey_object_id})
            return [Review.from_dict(review) for review in reviews]
        except Exception as e:
            print(f"Error getting reviews by survey: {e}")
            return []
    
    def get_reviews_by_store(self, store_id: str):
        """
        Get all reviews for a specific store
        """
        try:
            store_object_id = ObjectId(store_id) if isinstance(store_id, str) else store_id
            reviews = self.collection.find({"storeId": store_object_id})
            return [Review.from_dict(review) for review in reviews]
        except Exception as e:
            print(f"Error getting reviews by store: {e}")
            return []
    
    def get_review_by_id(self, review_id: str):
        """
        Get a specific review by ID
        """
        try:
            review_object_id = ObjectId(review_id) if isinstance(review_id, str) else review_id
            review = self.collection.find_one({"_id": review_object_id})
            return Review.from_dict(review) if review else None
        except Exception as e:
            print(f"Error getting review by ID: {e}")
            return None
    
    def update_review(self, review_id: str, **kwargs):
        """
        Update a review with new data
        """
        try:
            review_object_id = ObjectId(review_id) if isinstance(review_id, str) else review_id
            
            # Convert string IDs to ObjectId if provided
            update_data = {}
            for key, value in kwargs.items():
                if key in ["surveyId", "storeId"] and isinstance(value, str):
                    update_data[key] = ObjectId(value)
                else:
                    update_data[key] = value
            
            result = self.collection.update_one(
                {"_id": review_object_id},
                {"$set": update_data}
            )
            
            print(f"Review update result - matched: {result.matched_count}, modified: {result.modified_count}")
            return result.modified_count > 0
        except Exception as e:
            print(f"Error updating review: {e}")
            return False
    
    def delete_review(self, review_id: str):
        """
        Delete a review
        """
        try:
            review_object_id = ObjectId(review_id) if isinstance(review_id, str) else review_id
            result = self.collection.delete_one({"_id": review_object_id})
            return result.deleted_count > 0
        except Exception as e:
            print(f"Error deleting review: {e}")
            return False
    
    def get_reviews_by_platform(self, platform: str):
        """
        Get all reviews for a specific platform
        """
        try:
            reviews = self.collection.find({"platform": platform})
            return [Review.from_dict(review) for review in reviews]
        except Exception as e:
            print(f"Error getting reviews by platform: {e}")
            return []
    
    def get_reviews_by_rating_range(self, min_rating: int, max_rating: int):
        """
        Get reviews within a specific rating range
        """
        try:
            reviews = self.collection.find({
                "rating": {"$gte": min_rating, "$lte": max_rating}
            })
            return [Review.from_dict(review) for review in reviews]
        except Exception as e:
            print(f"Error getting reviews by rating range: {e}")
            return []

# Global service instance
survey_response_service = SurveyResponseService() 
review_service = ReviewService() 