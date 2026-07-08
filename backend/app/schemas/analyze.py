from pydantic import BaseModel
from app.schemas.analysis import AnalysisResponse


class AnalyzeRequest(BaseModel):
    filename: str


class AnalyzeResponse(BaseModel):
    filename: str
    analysis: AnalysisResponse