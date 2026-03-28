
ARG ALPINE_VERSION=3.23

######################################### BASE ##############################################
FROM node:22-alpine${ALPINE_VERSION} AS base

ENV NEXT_TELEMETRY_DISABLED=1
ENV CI=TRUE

WORKDIR /app

RUN apk add --no-cache tini libc6-compat

###################################### DEPENDENCIES #########################################
FROM base AS deps

COPY package*.json ./

RUN npm ci

###################################### DEVOLOPMENT STAGE #####################################

FROM deps AS dev

ENV NODE_ENV=development

EXPOSE 3000

CMD [ "npm", "run", "dev" ]

###################################### BUILD STAGE ##########################################

FROM deps AS build

COPY . .

RUN npm run build

###################################### PRODUCTION STAGE ######################################

FROM base AS prod

ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

COPY --from=build --chown=node:node /app/.next/standalone/ ./
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next/static ./.next/static

USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
             CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:${PORT}/api/health || exit 1

ENTRYPOINT ["/sbin/tini", "--"]
CMD [ "node", "server.js" ]
