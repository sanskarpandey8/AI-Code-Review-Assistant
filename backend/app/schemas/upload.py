from pydantic import BaseModel
from app.schemas.analysis import AnalysisResponse

class UploadResponse(BaseModel):

    filename: str

    file_size: int

    language: str

    status: str

    line_count: int

    character_count: int

    analysis: AnalysisResponse