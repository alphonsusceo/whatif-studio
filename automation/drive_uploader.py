"""Google Drive Uploader for 24/7 GitHub Actions & Local Runs.

Supports:
1. GDRIVE_SERVICE_ACCOUNT_JSON secret (recommended for unattended GitHub Actions).
   Share the target Drive folder once with the service account email as Editor.
2. Local `gdrive` CLI fallback when `use_local_cli=True`.
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
from typing import Dict, List

DEFAULT_FOLDER_ID = os.environ.get("GDRIVE_FOLDER_ID", "118j2HbsD7FDDiXsBXoi6N9jFHwzXGv4y")


def upload_files(
    file_paths: List[str],
    folder_id: str = DEFAULT_FOLDER_ID,
    use_local_cli: bool = False,
) -> Dict[str, str]:
    results: Dict[str, str] = {}
    sa_json = os.environ.get("GDRIVE_SERVICE_ACCOUNT_JSON", "").strip()

    if sa_json:
        from google.oauth2 import service_account
        from googleapiclient.discovery import build
        from googleapiclient.http import MediaFileUpload

        info = json.loads(sa_json)
        creds = service_account.Credentials.from_service_account_info(
            info, scopes=["https://www.googleapis.com/auth/drive.file"]
        )
        service = build("drive", "v3", credentials=creds, cache_discovery=False)

        for path in file_paths:
            if not os.path.exists(path):
                continue
            name = os.path.basename(path)
            media = MediaFileUpload(path, resumable=True)
            body = {"name": name, "parents": [folder_id]}
            created = service.files().create(
                body=body, media_body=media, fields="id,webViewLink", supportsAllDrives=True
            ).execute()
            results[name] = created.get("webViewLink", created.get("id", ""))
        return results

    if use_local_cli and shutil.which("gdrive"):
        for path in file_paths:
            if not os.path.exists(path):
                continue
            name = os.path.basename(path)
            out = subprocess.check_output(
                ["gdrive", "mutate", "upload", path, "--parent", folder_id],
                text=True,
            ).strip()
            results[name] = out
        return results

    print("[drive_uploader] GDRIVE_SERVICE_ACCOUNT_JSON not set — skipping Drive upload.")
    return results
