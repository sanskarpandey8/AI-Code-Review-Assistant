from pydantic import BaseModel


class AnalysisResponse(BaseModel):
    summary: str
    issues: list[str]
    improvements: list[str]
    time_complexity: str
    space_complexity: str