from pathlib import Path

from app.services.code_reader_service import read_code_file

UPLOAD_DIR = Path("uploads")

UPLOAD_DIR.mkdir(exist_ok=True)

EXTENSIONS = {
    ".py": "Python",
    ".cpp": "C++",
    ".java": "Java",
    ".js": "JavaScript"
}


def save_uploaded_file(file):

    extension = Path(file.filename).suffix.lower()

    if extension not in EXTENSIONS:
        raise ValueError("Unsupported file type")

    filepath = UPLOAD_DIR / file.filename

    with open(filepath, "wb") as buffer:
        buffer.write(file.file.read())

    file_info = read_code_file(filepath)
    from app.services.llm_service import review_code
    analysis = review_code(
    file_info["content"]
    )

    return {
    "filename": file.filename,
    "file_size": filepath.stat().st_size,
    "language": EXTENSIONS[extension],
    "status": "Uploaded Successfully",
    "line_count": file_info["line_count"],
    "character_count": file_info["character_count"],
    "analysis": analysis
}