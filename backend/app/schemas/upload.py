from pydantic import BaseModel

class UploadResponse(BaseModel):

    filename: str

    file_size: int

    language: str

    status: str

    line_count: int

    character_count: int
    
    content: str
