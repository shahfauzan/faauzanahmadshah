# Public YouTube feed Worker

This Worker serves two independent public feeds:

- `/api/youtube/creator` uses `CREATOR_YOUTUBE_CHANNEL_ID`.
- `/api/youtube/farm-family` uses `FARM_FAMILY_YOUTUBE_CHANNEL_ID`.

It reads channel details and the channel's uploads playlist through YouTube Data API v3. The API key is sent only from the Worker to Google and is declared as the `YOUTUBE_API_KEY` secret binding. Public responses are cached for five minutes. OAuth is not used.

## Configure and run locally

1. Copy `.dev.vars.example` to `.dev.vars` and enter the key from the Cloudflare secret store in `YOUTUBE_API_KEY`. Do not commit `.dev.vars`.
2. Set the portfolio build variable `PUBLIC_YOUTUBE_FEED_URL` to the Worker origin, without a trailing slash.
3. Run `npm install` in this directory, then `npm run dev` to exercise the Worker locally.

The two public channel IDs are held once in `cloudflare.config.ts` as Worker configuration bindings. For a production setup, bind the existing API key secret to the Worker named `fauzan-youtube-public-feed` and configure the portfolio build variable. This repository setup does not deploy or change production settings.

## Deploy

Deploy only after the Worker secret and the portfolio endpoint are configured in the intended Cloudflare environment. `npm run deploy` publishes the Worker; it is deliberately not run as part of this change.
