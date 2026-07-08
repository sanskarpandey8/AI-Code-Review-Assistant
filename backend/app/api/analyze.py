from fastapi import APIRouter, HTTPException

from app.schemas.analyze import AnalyzeRequest, AnalyzeResponse
from app.services.analyze_service import analyze_file

router = APIRouter(
    prefix="/analyze",
    tags=["Analyze"]
)


@router.post("/", response_model=AnalyzeResponse)
async def analyze(request: AnalyzeRequest):
    try:
        return analyze_file(request.filename)

    except FileNotFoundError as e:
        raise HTTPException(
            status_code=404,
            detail=str(e)
        )