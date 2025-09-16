# Use a lightweight Node.js image as the base
FROM node:18-alpine
# Set the working directory
WORKDIR /app
# Copy package.json and package-lock.json to leverage Docker cache
COPY package*.json ./
# Install application dependencies
RUN npm install
# Copy the rest of the application's source code
COPY . .
# Expose the port the app runs on
EXPOSE 3000
# Command to run the application
#CMD ["npm start"]
CMD ["npm", "start"]