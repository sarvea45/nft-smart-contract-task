const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyNFT Contract", function () {
  let MyNFT, nft;
  let owner, addr1, addr2;
  const NAME = "TestNFT";
  const SYMBOL = "TNFT";
  const MAX_SUPPLY = 5;
  const URI = "ipfs://test-uri";

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    MyNFT = await ethers.getContractFactory("MyNFT");
    nft = await MyNFT.deploy(NAME, SYMBOL, MAX_SUPPLY);
  });

  describe("Deployment", function () {
    it("Should set the correct name, symbol, and max supply", async function () {
      expect(await nft.name()).to.equal(NAME);
      expect(await nft.symbol()).to.equal(SYMBOL);
      expect(await nft.maxSupply()).to.equal(MAX_SUPPLY);
    });
  });

  describe("Minting", function () {
    it("Should allow owner to mint", async function () {
      await expect(nft.safeMint(addr1.address, URI))
        .to.emit(nft, "Minted")
        .withArgs(addr1.address, 0);
      expect(await nft.ownerOf(0)).to.equal(addr1.address);
      expect(await nft.tokenURI(0)).to.equal(URI);
    });

    it("Should fail if non-owner tries to mint", async function () {
      await expect(
        nft.connect(addr1).safeMint(addr1.address, URI)
      ).to.be.revertedWithCustomError(nft, "OwnableUnauthorizedAccount");
    });

    it("Should fail to mint beyond max supply", async function () {
      for (let i = 0; i < MAX_SUPPLY; i++) {
        await nft.safeMint(addr1.address, URI);
      }
      await expect(nft.safeMint(addr1.address, URI)).to.be.revertedWith("Max supply reached");
    });
  });

  describe("Transfers", function () {
    beforeEach(async function () {
      await nft.safeMint(owner.address, URI); 
    });

    it("Should transfer token correctly", async function () {
      await nft.transferFrom(owner.address, addr1.address, 0);
      expect(await nft.ownerOf(0)).to.equal(addr1.address);
    });
  });
});