#!/bin/sh
set -eu

: "${PORT:=80}"
export PORT
: "${REACT_APP_API_BASE_URL:?Set REACT_APP_API_BASE_URL to the public tracker API URL}"

envsubst '${REACT_APP_API_BASE_URL}' \
  < /etc/xpense/runtime-config.js.template \
  > /usr/share/nginx/html/runtime-config.js

exec /docker-entrypoint.sh nginx -g 'daemon off;'
