# MultiTorrents v0.2.0

Stremio HTTP protocol addon for open media and authorized BitTorrent releases. Node 22+, no dependencies. This iteration uses a built-in HTTP server instead of the previous SDK/Jackett prototype. It does not connect to the screenshot indexers. A static operator-reviewed registry replaces unrestricted live searches. No user secrets are encoded in configuration URLs.

## Run
`npm test`, then `npm start`. Open http://localhost:7000/configure. Copy the generated manifest URL into a compatible Stremio client. For a publicly accessible addon deploy the Dockerfile on an HTTPS host such as Render, and share its `/configure` URL. GitHub hosts code, not the running server. Public deployment and listing are not performed by this archive. Playback in Stremio/iOS is not verified.

## Sources
`data/media.json` is the registry. To add a source you control, add an entry with provider `manual`, type `movie` or `series`, IMDb id (series uses `tt...:season:episode`), title, quality, license and HTTPS source page, and either an HTTPS media `url` or a 40-hex `infoHash` (optional integer `fileIdx`). Optional numeric `seeders` and `size`. Set `MEDIA_FILE` to a private registry path if needed. Only register releases verified as authorized by the operator; license fields are metadata, not an automated rights verification. No external indexers or live seeder counts are implemented. Included sample: Big Buck Bunny, copyright 2008 Blender Foundation / www.bigbuckbunny.org, CC BY 3.0, https://peach.blender.org/download/. The sample is a direct video, not a torrent; live availability/playback was not tested.

## Deployment
Connect the public MultiTorrents repository to Render as a Docker Web Service. Set health check `/health`. After deployment, open the assigned HTTPS domain followed by `/configure`. Test with Big Buck Bunny (tt1254207) and a compatible client before public announcement. Do not commit secrets or private media. BitTorrent playback can upload data to other peers.

Protocol docs: https://github.com/Stremio/stremio-addon-sdk/blob/master/docs/protocol.md
