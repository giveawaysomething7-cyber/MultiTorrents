# MultiTorrents v0.2.0

Stremio addon for open media and authorized BitTorrent releases. Node 22+, no dependencies. Uses an operator-reviewed static registry, not external indexers.

## Run
`npm test`, then `npm start`. Open http://localhost:7000/configure. Copy the generated manifest URL into a compatible Stremio client.

## Sources
`data/media.json` contains authorized releases reviewed by the operator. The included Blender sample Big Buck Bunny is CC BY 3.0 (© 2008 Blender Foundation / www.bigbuckbunny.org) and uses a direct video URL, not a torrent. Only add content you have permission to share. No live indexers or seeder counts are implemented. License metadata does not verify rights automatically. BitTorrent playback may upload data to peers.

## Deploy
Connect this repository to Render as a Docker Web Service. Health check: `/health`. Open the assigned HTTPS domain followed by `/configure`. Test playback before announcing. GitHub does not run the addon server. Do not commit secrets or private media. Live availability and Stremio/iOS playback are unverified.
