# astronomads.com on the OVH server: the Next.js app, behind Traefik (which handles HTTPS). Built and published by
# .github/workflows/build-images.yml on every push to the deploy branch; settings come from the server's .env.
FROM public.ecr.aws/docker/library/node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci && test -x node_modules/.bin/next
COPY . .
# The commit this image is built from, at astronomads.com/version.json, so a deploy can check it went live.
ARG GIT_COMMIT=""
RUN printf '{"commit":"%s"}\n' "$GIT_COMMIT" > public/version.json
# typescript stays installed: Next.js reads next.config.ts when the server starts.
RUN npm run build

FROM public.ecr.aws/docker/library/node:20-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=8080
COPY --from=build /app /app
EXPOSE 8080
CMD ["npx", "next", "start", "-p", "8080"]
