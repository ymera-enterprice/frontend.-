from fastapi import APIRouter
router = APIRouter()

@router.get("/api/quality-metrics")
async def get_quality_metrics():
    return {
        "overallScore": 0.87,
        "maintainability": 0.82,
        "testCoverage": 0.91,
        "performance": 0.85,
        "security": 0.89,
        "complexity": 0.76,
        "documentation": 0.88,
        "reliability": 0.92,
        "duplication": 0.79,
        "technicalDebt": 0.73,
        "details": {
            "linesOfCode": 45231,
            "files": 287,
            "functions": 1523,
            "classes": 198,
            "issues": 23,
            "vulnerabilities": 2
        }
    }