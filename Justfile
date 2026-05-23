#!/usr/bin/env just --justfile
set windows-shell := ["powershell.exe", "-NoLogo", "-NoProfile", "-Command"]
set shell := ["bash", "-c"]
set dotenv-load := true

ftp_host        := env_var_or_default("FTP_HOST", "")
ftp_user        := env_var_or_default("FTP_USER", "")
ftp_password    := env_var_or_default("FTP_PASSWORD", "")
ftp_remote_path := env_var_or_default("FTP_REMOTE_PATH", "/public_html")
cf_zone_id      := env_var_or_default("CF_ZONE_ID", "")
cf_api_token    := env_var_or_default("CF_API_TOKEN", "")

default:
    @just --list

install:
    composer install
    pnpm i

dev: install
    pnpm run dev

[windows]
build: install
    pnpm run build
    Copy-Item ./api ./dist/ -Recurse -Force
    Copy-Item ./.env.production ./dist/.env -Force
    Copy-Item ./.htaccess ./dist/ -Force
    Copy-Item ./nginx.conf ./dist/ -Force
    Copy-Item ./composer.json ./dist/ -Force
    Copy-Item ./set_root.php ./dist/ -Force

[linux]
[macos]
build: install
    pnpm run build
    cp -r ./api ./dist/
    cp ./.env.production ./dist/.env
    cp ./.htaccess ./dist/
    cp ./nginx.conf ./dist/
    cp ./composer.json ./dist/
    cp ./set_root.php ./dist/

[windows]
publish: build
    Get-ChildItem -Path ./dist -Recurse -File | ForEach-Object { $rel = $_.FullName.Substring((Resolve-Path ./dist).Path.Length + 1).Replace('\', '/'); curl.exe --ftp-create-dirs -s -T $_.FullName "ftp://{{ftp_host}}{{ftp_remote_path}}/$rel" --user "{{ftp_user}}:{{ftp_password}}" }
    Invoke-RestMethod -Uri "https://api.cloudflare.com/client/v4/zones/{{cf_zone_id}}/purge_cache" -Method Post -Headers @{ Authorization = "Bearer {{cf_api_token}}"; "Content-Type" = "application/json" } -Body '{"purge_everything":true}'

[linux]
[macos]
publish: build
    for f in $(find dist -type f); do curl --ftp-create-dirs -s -T "$f" "ftp://{{ftp_host}}{{ftp_remote_path}}/${f#dist/}" --user "{{ftp_user}}:{{ftp_password}}"; done
    curl -s -X POST "https://api.cloudflare.com/client/v4/zones/{{cf_zone_id}}/purge_cache" -H "Authorization: Bearer {{cf_api_token}}" -H "Content-Type: application/json" --data '{"purge_everything":true}'
