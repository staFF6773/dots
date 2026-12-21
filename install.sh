#!/usr/bin/env bash
set -euo pipefail

SRC_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/config"
DEST_DIR="${XDG_CONFIG_HOME:-$HOME/.config}"

if [[ ! -d "$SRC_DIR/caelestia" || ! -d "$SRC_DIR/hypr" ]]; then
  echo "No se encontró la carpeta config/caelestia o config/hypr junto a install.sh" >&2
  exit 1
fi

echo "Copiando configuración a: $DEST_DIR"
mkdir -p "$DEST_DIR/caelestia" "$DEST_DIR/hypr/scheme"

# Copia sin borrar archivos extra del destino.
cp -a "$SRC_DIR/caelestia/." "$DEST_DIR/caelestia/"
cp -a "$SRC_DIR/hypr/." "$DEST_DIR/hypr/"

echo "Listo. Reinicia Hyprland o el shell de Caelestia para aplicar los cambios."
