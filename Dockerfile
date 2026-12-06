# Build stage
FROM node:22-alpine AS build
WORKDIR /kaur_manpreet_final_site
COPY package*.json ./
RUN npm install --legacy-peer-deps && npm install ajv@^8.12.0 --legacy-peer-deps
COPY . .
RUN CI=false npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /kaur_manpreet_final_site/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
