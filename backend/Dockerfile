FROM node:22-alpine
WORKDIR /app
COPY . .
RUN node backend/build.js && chown -R node backend/data
USER node
EXPOSE 3000
VOLUME /app/backend/data
CMD ["node", "backend/server.js"]
