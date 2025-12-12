# NFT Smart Contract & Dockerized Test Suite

## Overview
This project implements an ERC-721 compliant NFT smart contract (`MyNFT.sol`) with a comprehensive automated test suite. The environment is fully Dockerized to ensure reproducibility and ease of testing.

## Contract Features
* **ERC-721 Standard:** Full implementation of the non-fungible token standard using OpenZeppelin.
* **Max Supply:** Enforces a strict limit on the total number of tokens that can be minted.
* **Access Control:** Uses `Ownable` to restrict minting and pausing operations to the contract owner.
* **Auto-Increment IDs:** Token IDs are automatically assigned and incremented (0, 1, 2...).
* **Metadata:** Supports per-token URI storage for metadata.
* **Safety:** Includes `ReentrancyGuard` and checks for zero-address interactions.

## Project Structure
* `contracts/`: Contains the Solidity source code (`MyNFT.sol`).
* `test/`: Contains the Hardhat/Chai test suite (`MyNFT.test.js`).
* `Dockerfile`: Configuration for the containerized test environment.
* `hardhat.config.js`: Toolchain configuration.

## How to Run Tests (Docker)
The entire test suite can be executed with a single command using Docker. This builds the environment, compiles the contract, and runs all tests.

1.  **Build the Docker Image:**
    ```bash
    docker build -t nft-test .
    ```

2.  **Run the Test Suite:**
    ```bash
    docker run nft-test
    ```

**Expected Output:**
The container will output the test results from Hardhat, showing passing checks for Deployment, Minting, Transfers, and Gas usage.

## Local Development (Optional)
If you wish to run tests locally without Docker:
1.  Install dependencies: `npm install`
2.  Run tests: `npx hardhat test`