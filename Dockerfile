# Use Node.js LTS (Alpine for speed)
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files first to cache dependencies
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the source code
COPY . .

# Compile the contract inside Docker
RUN npx hardhat compile

# Default command: Run the tests
CMD ["npx", "hardhat", "test"]
