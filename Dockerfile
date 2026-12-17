# Stage 1: Build the React app
FROM node:18.14.1 as build

# Set the working directory inside the container
WORKDIR /app

# Copy the package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the entire project directory into the container
COPY . .

# Remove specific source files before building (we only have tsx files)
RUN rm -f src/index.js src/App.js

# Build the React application
RUN npm run build

# Stage 2: Serve the app using NGINX
FROM nginx:stable-alpine

# Copy the React build output to the NGINX HTML directory
COPY --from=build /app/build /usr/share/nginx/html

# Configure NGINX at container startup so Railway's PORT is honored.
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY runtime-config.js.template /etc/xpense/runtime-config.js.template
COPY docker-entrypoint.sh /usr/local/bin/xpense-entrypoint.sh
RUN chmod +x /usr/local/bin/xpense-entrypoint.sh

# Expose port 80 for the container
EXPOSE 80

ENTRYPOINT ["/usr/local/bin/xpense-entrypoint.sh"]
