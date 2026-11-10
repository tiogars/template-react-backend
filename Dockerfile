FROM nginxinc/nginx-unprivileged:1.30-alpine
# Runtime URLs exposed through /config.js; empty values fall back to the build-time VITE_* values.
ENV API_BASE_URL="" \
    DOCS_BASE_URL="" \
    GITHUB_BASE_URL="" \
    NGINX_ENVSUBST_FILTER="^(API_BASE_URL|DOCS_BASE_URL|GITHUB_BASE_URL)$"
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
