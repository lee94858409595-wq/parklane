# Reliable Railway/Docker build for the ParkLane Next.js app.
# Place this file at the SAME folder level as package.json.
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:20-alpine AS run
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app ./
EXPOSE 3000
# Railway injects $PORT; bind Next to it (falls back to 3000 locally).
CMD ["sh","-c","npm run start -- -p ${PORT:-3000} -H 0.0.0.0"]
