from pathlib import Path


def read_code_file(filepath: Path):
    """
    Read uploaded code file and return basic information.
    """

    content = filepath.read_text(encoding="utf-8")

    return {
        "content": content,
        "line_count": len(content.splitlines()),
        "character_count": len(content)
    }