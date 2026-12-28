# Runs the static site with nginx as a non-root user on port 8080.
FROM nginxinc/nginx-unprivileged:stable-alpine

# Links the published image to its GitHub repository
LABEL org.opencontainers.image.source="https://github.com/mouaz-al-shbib/wedding"

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
# Copy only what the site needs
COPY index.html robots.txt favicon.ico /usr/share/nginx/html/
COPY men /usr/share/nginx/html/men
COPY women /usr/share/nginx/html/women
COPY css /usr/share/nginx/html/css
COPY js /usr/share/nginx/html/js
COPY fonts /usr/share/nginx/html/fonts
COPY assets /usr/share/nginx/html/assets

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/men/ || exit 1
