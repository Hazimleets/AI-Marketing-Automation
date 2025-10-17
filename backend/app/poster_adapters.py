# ai_marketing_automation/backend/app/poster_adapters.py

import time
from typing import Any

class BaseAdapter:
    def publish(self, file_path: str, caption: str) -> Any:
        raise NotImplementedError

class MockAdapter(BaseAdapter):
    def publish(self, file_path: str, caption: str) -> dict:
        time.sleep(1)
        return {"status": "mock-posted", "file": file_path, "caption": caption}

class FacebookAdapter(BaseAdapter):
    def publish(self, file_path: str, caption: str) -> dict:
        # Place FB Graph API integration here
        time.sleep(1)
        return {"status": "facebook-posted", "file": file_path, "caption": caption}

class InstagramAdapter(BaseAdapter):
    def publish(self, file_path: str, caption: str) -> dict:
        # Use Instagram Graph API sequence (create media obj -> publish)
        time.sleep(1)
        return {"status": "instagram-posted", "file": file_path, "caption": caption}

class LinkedInAdapter(BaseAdapter):
    def publish(self, file_path: str, caption: str) -> dict:
        # Use LinkedIn media upload + UGC post
        time.sleep(1)
        return {"status": "linkedin-posted", "file": file_path, "caption": caption}

def get_adapter_for(provider: str):
    p = (provider or "").lower()
    if p == "facebook":
        return FacebookAdapter()
    if p == "instagram":
        return InstagramAdapter()
    if p == "linkedin":
        return LinkedInAdapter()
    return MockAdapter()
