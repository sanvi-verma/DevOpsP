# Use official Node.js image
FROM node:18

# Set working directory
WORKDIR /app

# Copy package files first (for better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the app files
COPY . .

# Expose port 8080
EXPOSE 8080

# Start the app
CMD ["node", "app.js"]
