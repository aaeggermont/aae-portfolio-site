FROM node:22-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install -g npm@11

# The lockfile is written on Apple Silicon, so it does not list the Linux
# binaries this image needs. npm ci stops when those entries are missing.
# npm install resolves them here, for linux/amd64.
RUN npm install

COPY . .

CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]

# CMD ["npm", "run", "dev", "--", "--webpack", "--hostname", "0.0.0.0"]
