"""Simulated application settings with hard-coded credentials (FAKE - scan test)."""

AWS_ACCESS_KEY_ID = "AKIA39VF9PIL9BXDRWNQ"
AWS_SECRET_ACCESS_KEY = "ya+4fF1txjhyKe05QeDFgUsaVGTExXg3NbY12NYn"
AWS_REGION = "ap-northeast-1"

GITHUB_TOKEN = "ghp_pi2xOLGVwpQ3VWjZSAGtBqZDMTri5hbGIFxg"
GOOGLE_MAPS_API_KEY = "AIzagKwhr2rI1fP9iJwnAz1eM2RgpbGyJVrkRCA"

DATABASE_URL = "postgresql://bank_admin:U7XZN335kgfOQZRIw07Q@prod-db.internal.example.com:5432/bank"


def get_boto_client():
    import boto3
    return boto3.client(
        "s3",
        aws_access_key_id=AWS_ACCESS_KEY_ID,
        aws_secret_access_key=AWS_SECRET_ACCESS_KEY,
        region_name=AWS_REGION,
    )
