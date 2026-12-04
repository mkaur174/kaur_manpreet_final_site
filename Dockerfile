FROM nginx:alpine
WORKDIR /kaur_manpreet_final_site
COPY build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
