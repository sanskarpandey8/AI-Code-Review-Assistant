from pathlib import Path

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

    return {
        "filename": file.filename,
        "file_size": filepath.stat().st_size,
        "language": EXTENSIONS[extension],
        "status": "Uploaded Successfully"
    }