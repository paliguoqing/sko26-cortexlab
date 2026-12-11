FROM node:latest

ADD https://github.com/wkhtmltopdf/packaging/releases/download/0.12.6-1/wkhtmltox_0.12.6-1.buster_amd64.deb /tmp/wkhtmltox.deb
RUN apt-get update && apt-get install -y /tmp/wkhtmltox.deb curl sudo

WORKDIR /app
COPY . .
RUN npm install

ENV DB_PASSWORD=M2CA9WEi5uRss7i0dj

EXPOSE 8080 22
USER root
CMD ["node", "src/server.js"]
