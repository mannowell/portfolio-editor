# Stage 1: Minification
FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN apk add --no-cache python3 py3-pip make g++ && \
    npm install -g html-minifier-terser csso-cli terser 2>/dev/null && \
    mkdir -p dist && \
    for f in *.html; do \
      html-minifier-terser --collapse-whitespace --remove-comments --remove-optional-tags \
        --remove-redundant-attributes --remove-script-type-attributes \
        --use-short-doctype --minify-css true --minify-js true \
        -o "dist/$f" "$f"; \
    done && \
    cp -r assets dist/ && \
    csso styles.css > dist/styles.css && \
    terser script.js -c -m -o dist/script.js && \
    cp sitemap.xml robots.txt nginx.conf dist/ 2>/dev/null || true

# Stage 2: Serve with nginx
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
RUN rm -f /usr/share/nginx/html/index.html.orig 2>/dev/null || true
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost/ || exit 1
CMD ["nginx", "-g", "daemon off;"]
