# Build stage
FROM node:18-alpine AS build
WORKDIR /kaur_manpreet_final_site
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /kaur_manpreet_final_site/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]