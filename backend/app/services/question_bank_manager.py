import os
import json
from typing import List, Dict, Any

LANGUAGES = ["JavaScript", "React", "Python", "TypeScript", "Java"]
SENIORITY_LEVELS = ["Junior", "Mid", "Senior", "Lead/Staff"]

class QuestionBankManager:
    """
    Manages dedicated JSON question banks per language:
    - Files: javascript.json, react.json, python.json, typescript.json, java.json
    - Levels: Junior, Mid, Senior, Lead/Staff
    """
    def __init__(self, data_dir_path: str = None):
        if not data_dir_path:
            base_dir = os.path.dirname(os.path.dirname(__file__))
            data_dir_path = os.path.join(base_dir, "data", "questions")
        
        self.data_dir_path = data_dir_path
        self.question_db = self._load_all_language_files()

    def _load_all_language_files(self) -> Dict[str, Dict[str, List[Dict[str, Any]]]]:
        db = {}
        for lang in LANGUAGES:
            file_name = f"{lang.lower()}.json"
            file_path = os.path.join(self.data_dir_path, file_name)
            
            if os.path.exists(file_path):
                try:
                    with open(file_path, "r", encoding="utf-8") as f:
                        db[lang] = json.load(f)
                        print(f"[QuestionBankManager] Loaded {file_name} successfully.")
                except Exception as e:
                    print(f"[QuestionBankManager] Error reading {file_name}: {e}")
                    db[lang] = {lvl: [] for lvl in SENIORITY_LEVELS}
            else:
                db[lang] = {lvl: [] for lvl in SENIORITY_LEVELS}

        return db

    def get_questions(self, language: str, seniority: str, limit: int = 3) -> List[Dict[str, Any]]:
        # Match language
        matched_lang = "Python"
        for l in LANGUAGES:
            if l.lower() in language.lower():
                matched_lang = l
                break

        lang_data = self.question_db.get(matched_lang, {})

        # Match level (Junior, Mid, Senior, Lead/Staff)
        matched_level = "Mid"
        if "junior" in seniority.lower():
            matched_level = "Junior"
        elif "lead" in seniority.lower() or "staff" in seniority.lower() or "architect" in seniority.lower():
            matched_level = "Lead/Staff"
        elif "senior" in seniority.lower():
            matched_level = "Senior"
        else:
            matched_level = "Mid"

        level_questions = lang_data.get(matched_level, [])
        
        if not level_questions:
            # Fallback to any level if specific level empty
            for lvl in SENIORITY_LEVELS:
                if lang_data.get(lvl):
                    level_questions = lang_data[lvl]
                    break

        return level_questions[:limit]

question_bank_manager = QuestionBankManager()
