# Mock server

This mode is opt-in and does not query any external indexer. The mock streams are deliberately non-playable `.invalid` URLs; counts and sizes are fictional.

## Run locally

```sh
MEDIA_FILE=data/mock.json npm start
```

Open `http://localhost:7000/configure`. Inspect `/health`, `/manifest.json`, `/stream/movie/tt1254207.json` or `/stream/series/tt0000000:1:1.json`. The mock movie has three qualities (2160p, 1080p, 720p).

## Render

In your Docker web service, set environment variable `MEDIA_FILE` to `data/mock.json` and deploy the current main branch. For isolation, use a separate service if you want to keep the regular addon available. Remove the variable and redeploy to restore the original authorized media registry. No Render deployment or playback has been verified.
