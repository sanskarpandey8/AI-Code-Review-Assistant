from pathlib import Path

from app.services.code_reader_service import read_code_file
from app.services.llm_service import review_code

UPLOAD_DIR = Path("uploads")

EXTENSIONS = {
    ".py": "Python",
    ".cpp": "C++",
    ".java": "Java",
    ".js": "JavaScript"
}


def analyze_file(filename: str):
    filepath = UPLOAD_DIR / filename

    if not filepath.exists():
        raise FileNotFoundError("File not found")

    file_info = read_code_file(filepath)

    analysis = review_code(file_info["content"])

    return {
        "filename": filename,
        "language": EXTENSIONS.get(filepath.suffix.lower(), "text"),
        "analysis": analysis
    }