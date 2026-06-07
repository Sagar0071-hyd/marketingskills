# Higgsfield

AI image and video generation platform with cinematic camera controls, Soul ID character training, and a marketing studio for branded assets.

## Capabilities

| Integration | Available | Notes |
|-------------|-----------|-------|
| API | ✓ | REST API at cloud.higgsfield.ai |
| MCP | - | Not available |
| CLI | ✓ | Official CLI + this repo's CLI wrapper |
| SDK | ✓ | Python `higgsfield-client` |

## Authentication

- **Type**: API Key
- **Env var (combined)**: `HF_KEY="<api-key>:<api-secret>"`
- **Env var (separate)**: `HF_API_KEY` and `HF_API_SECRET`
- **Base URL**: `https://cloud.higgsfield.ai`
- **Get credentials**: [cloud.higgsfield.ai](https://cloud.higgsfield.ai)

## Common Agent Operations

### Generate an image (text-to-image)

```bash
POST https://cloud.higgsfield.ai/bytedance/seedream/v4/text-to-image

Authorization: Bearer <api-key>:<api-secret>
Content-Type: application/json

{
  "prompt": "A minimalist product shot of running shoes on white background",
  "aspect_ratio": "16:9"
}
```

### Generate a video (text-to-video)

```bash
POST https://cloud.higgsfield.ai/video/text-to-video

{
  "prompt": "Product reveal with cinematic push-in camera move",
  "model": "kling",
  "duration": 5
}
```

### Generate a video from an image (image-to-video)

```bash
POST https://cloud.higgsfield.ai/video/image-to-video

{
  "image_url": "https://...",
  "prompt": "FPV drone shot pulling back to reveal cityscape",
  "camera_move": "zoom_out"
}
```

### Poll request status

```bash
GET https://cloud.higgsfield.ai/requests/<request_id>
```

### List available models

```bash
GET https://cloud.higgsfield.ai/models
```

### Check account balance

```bash
GET https://cloud.higgsfield.ai/account/balance
```

## Installing the Official CLI

```bash
# macOS/Linux
curl -fsSL https://raw.githubusercontent.com/higgsfield-ai/cli/main/install.sh | sh

# Homebrew
brew install higgsfield-ai/tap/higgsfield

# npm
npm install -g @higgsfield/cli
```

After installation:

```bash
higgsfield auth login
```

## Python SDK

```bash
pip install higgsfield-client
```

```python
import os
from higgsfield_client import HiggsFieldClient

client = HiggsFieldClient()  # reads HF_KEY or HF_API_KEY + HF_API_SECRET

result = client.subscribe(
    "bytedance/seedream/v4/text-to-image",
    {"prompt": "Bold product ad, dark background, dramatic lighting"}
)
print(result)
```

## Key Features for Marketing

- **50+ camera movements** — zooms, pans, FPV drone shots, orbit, push-in/out
- **Soul ID** — train a face-faithful character once, reuse across all campaigns
- **Image-to-video** — animate static product images into dynamic video ads
- **Marketing Studio** — produce branded assets with style consistency
- **Models supported** — FLUX.2, Kling v3.0, Veo 3.1, Seedream v4, and 30+ others

## Common Use Cases

- **Video ads** — Social media video with cinematic camera work
- **Product animation** — Bring still product shots to life
- **Brand character** — Train a Soul ID for consistent spokesperson appearances
- **Campaign variations** — Generate multiple camera/style variants of the same concept
- **UGC-style content** — Mobile-first, authentic-feel video at scale
