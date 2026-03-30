FROM node:18

WORKDIR /app

COPY backend ./backend
COPY frontend ./frontend

# THEN install dependencies
WORKDIR /app/backend
RUN npm install
EXPOSE 5050

CMD ["node", "server.js"]