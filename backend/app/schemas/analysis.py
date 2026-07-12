from pydantic import BaseModel


class AnalysisResponse(BaseModel):

    overall_score: int

    readability_score: int

    maintainability_score: int

    best_practices_score: int

    review_level: str

    summary: str

    issues: list[str]

    improvements: list[str]

    time_complexity: str

    space_complexity: str

    documentation: str
    
    refactored_code: str