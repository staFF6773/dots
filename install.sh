#!/bin/sh
# install dots into ~/.config

set -e

cd "$(dirname "$0")"

mkdir -p ~/.config/caelestia ~/.config/hypr
cp -R config/caelestia/. ~/.config/caelestia/
cp -R config/hypr/. ~/.config/hypr/

echo done
