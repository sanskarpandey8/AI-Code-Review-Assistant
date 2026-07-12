from fastapi import APIRouter

from app.api.health import router as health_router
from app.api.upload import router as upload_router
from app.api.analyze import router as analyze_router

from app.api.chat import router as chat_router

router = APIRouter()

router.include_router(health_router)
router.include_router(upload_router)
router.include_router(analyze_router)
router.include_router(chat_router)