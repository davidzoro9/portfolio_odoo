# Use a lightweight web server image
FROM nginx:alpine

# Copy static website files (index.html, app.js, style.css, etc.)
COPY . /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
