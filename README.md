# Rice retro estilo Unix clásico

Dotfiles para **NixOS + Hyprland + Caelestia shell** con aspecto retro/Unix clásico, pero manteniendo los colores dinámicos generados desde el wallpaper.

## Contenido

```text
config/
├── caelestia/
│   ├── cli.json
│   ├── shell.json
│   ├── shell-tokens.json
│   ├── user-config.fish
│   ├── vscodium-theme.mjs
│   └── monitors/DP-1/shell.json
└── hypr/
    ├── hyprland.lua
    └── scheme/current.lua
```

## Instalación

```bash
git clone <url-del-repo> ~/rice
cd ~/rice
chmod +x install.sh
./install.sh
```

El script copia `config/caelestia` y `config/hypr` a `~/.config/`. Haz backup antes si ya tienes configuración propia.

## Requisitos

- NixOS
- Hyprland con configuración Lua
- Caelestia shell y CLI (`caelestia-shell`)
- Kitty
- Dolphin
- `hyprlauncher`
- LibreWolf
- `wpctl`, `brightnessctl`, `playerctl`
- Node.js para `vscodium-theme.mjs`
- Fuente Terminus TTF instalada en `~/.local/share/fonts/terminus-ttf/`

## Notas

- `config/hypr/scheme/current.lua` es generado por Caelestia al cambiar el wallpaper/scheme. Se incluye el actual como referencia; en otra máquina lo regenerará el CLI.
- `cli.json` usa rutas absolutas de NixOS (`/run/current-system/sw/bin/...`) y la ruta local del script de tema de VSCodium. Ajusta esas rutas si cambian.
- El logo por defecto vuelve al de NixOS (`nix-snowflake` desde `/etc/os-release`) porque no se fuerza `general.logo`.
- Los bordes de Hyprland usan `scheme.current` (`primary` y `outline`), `rounding = 0` y `border_size = 2`.
- Las animaciones de Caelestia usan `appearance.anim.durations.scale = 0.6` y curvas clásicas sin rebote en `shell-tokens.json`.

## Actualizar el repo desde tu máquina

```bash
cd ~/rice
cp -a ~/.config/caelestia/. config/caelestia/
cp -a ~/.config/hypr/. config/hypr/
git add .
git commit -m "Update rice"
```
