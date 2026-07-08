from fastapi import APIRouter, UploadFile, File, HTTPException

from app.schemas.upload import UploadResponse
from app.services.upload_service import save_uploaded_file

router = APIRouter(
    prefix="/upload",
    tags=["Upload"]
)


@router.post("/", response_model=UploadResponse)
async def upload_file(file: UploadFile = File(...)):
    try:
        return save_uploaded_file(file)

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )