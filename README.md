# Shorch Web Play

A Cloudflare Workers static-asset app with a small diagnostics API, branded for
`vpscloudgaming.dpdns.org`.

## Deploy

1. Install Node.js and Wrangler:
   `npm install -g wrangler`
2. Log in:
   `wrangler login`
3. From this project directory:
   `wrangler deploy`

The `wrangler.jsonc` file includes the custom domain `vpscloudgaming.dpdns.org`.
Cloudflare must have the domain in the same account/zone and the hostname must
be available for a Workers custom domain.

## Important scope

This is a new frontend and diagnostics foundation. It does not bundle or
reimplement Roblox's proprietary Web Play client, nor does it proxy Roblox
authentication/session cookies or game-join traffic. Roblox's published Web
Play support currently excludes iPad/iPhone; this project can measure browser
capabilities and site connectivity but cannot guarantee Roblox gameplay on
iPadOS until Roblox supports the platform.
