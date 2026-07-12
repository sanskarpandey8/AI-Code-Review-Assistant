from pathlib import Path

from app.services.code_reader_service import read_code_file
from app.services.llm_service import llm
from langchain_core.messages import HumanMessage

UPLOAD_DIR = Path("uploads")


def ask_question(filename: str, question: str):

    filepath = UPLOAD_DIR / filename

    if not filepath.exists():
        raise FileNotFoundError("File not found")

    file_info = read_code_file(filepath)

    prompt = f"""
You are an expert software engineer.

Below is the source code.

------------------------

{file_info["content"]}

------------------------

User Question:

{question}

Answer in a clear and beginner-friendly way.
"""

    response = llm.invoke([HumanMessage(content=prompt)])

    return {
        "answer": response.content
    }