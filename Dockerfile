# Dockerfile for Next.js app (development mode)
FROM node:24-alpine

# Set working directory
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm install

# Copy the rest of the app
COPY . .

# Expose the default Next.js port
EXPOSE 3000

# Start the app in development mode
CMD ["npm", "run", "dev"]
