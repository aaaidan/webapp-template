#!/bin/sh
# Builds and publishes dist/ to the surge domain named in public/CNAME.
# Refuses to run until that file exists, so a new app can't overwrite another
# site by accident. Usage: npm run deploy
set -eu
if [ ! -s public/CNAME ]; then
    echo "Not configured: put the surge domain in public/CNAME" >&2
    echo "(e.g. my-app.surge.sh) before deploying." >&2
    exit 1
fi
echo "Deploying to $(cat public/CNAME)"
npm run build
exec surge dist publish
