
// SPDX-License-Identifier: Unlicense
pragma solidity ^0.8.0;

import "./ERC721.sol";
import "./ERC721Enumerable.sol";
import "./Ownable.sol";

contract NFT is ERC721, ERC721Enumerable, Ownable {
    using Strings for uint256;

    // Base URI for metadata storage
    string public baseURI;
    string public baseExtension = ".json";

    // Cost to mint an NFT
    uint256 public cost;

    // Maximum supply of NFTs
    uint256 public maxSupply;

    // Timestamp when minting is allowed
    uint256 public allowMintingOn;

    // Mapping to track registered businesses
    mapping(address => bool) public isRegisteredBusiness;

    // Struct to store NFT metadata details
    struct NFTMetadata {
        string name;
        string description;
        string image;
        string perk;
        bool isSoulbound;
    }

    // Mapping to store NFT metadata by token ID
    mapping(uint256 => NFTMetadata) public nftDetails;

    // Events for minting and withdrawals
    event Mint(uint256 amount, address minter);
    event Withdraw(uint256 amount, address owner);

    constructor(
        string memory _name,
        string memory _symbol,
        uint256 _cost,
        uint256 _maxSupply,
        uint256 _allowMintingOn,
        string memory _baseURI
    ) ERC721(_name, _symbol) {
        cost = _cost;
        maxSupply = _maxSupply;
        allowMintingOn = _allowMintingOn;
        baseURI = _baseURI;
    }

    // Function for businesses to register themselves
    function registerBusiness(address _business) external onlyOwner {
        isRegisteredBusiness[_business] = true;
    }

    // Simple minting function for testing
    function mint(uint256 _mintAmount) public payable {
        require(_mintAmount > 0, "Must mint at least 1 NFT");
        require(block.timestamp >= allowMintingOn, "Minting is not allowed yet");
        require(totalSupply() + _mintAmount <= maxSupply, "Exceeds max supply");
        require(msg.value >= cost * _mintAmount, "Insufficient funds");

        for (uint256 i = 1; i <= _mintAmount; i++) {
            uint256 tokenId = totalSupply() + 1;
            _safeMint(msg.sender, tokenId);
        }

        emit Mint(_mintAmount, msg.sender);
    }

    // Advanced minting function with metadata
    function mintWithMetadata(
        uint256 _mintAmount,
        string memory _name,
        string memory _description,
        string memory _image,
        string memory _perk,
        bool _soulbound
    ) public payable {
        require(isRegisteredBusiness[msg.sender], "Only registered businesses can mint");
        require(_mintAmount > 0, "Must mint at least 1 NFT");
        require(block.timestamp >= allowMintingOn, "Minting is not allowed yet");
        require(totalSupply() + _mintAmount <= maxSupply, "Exceeds max supply");
        require(msg.value >= cost * _mintAmount, "Insufficient funds");

        for (uint256 i = 1; i <= _mintAmount; i++) {
            uint256 tokenId = totalSupply() + 1;
            _safeMint(msg.sender, tokenId);

            // Store metadata details for the NFT
            nftDetails[tokenId] = NFTMetadata({
                name: _name,
                description: _description,
                image: _image,
                perk: _perk,
                isSoulbound: _soulbound
            });
        }

        emit Mint(_mintAmount, msg.sender);
    }

    // Function to verify if a user owns an NFT and can access perks
    function verifyPerk(uint256 tokenId, address user) external view returns (bool) {
        require(ownerOf(tokenId) == user, "User does not own this NFT");
        return true; // Perks can be validated off-chain if necessary
    }

    // Function to update perks dynamically
    function updatePerk(uint256 tokenId, string memory newPerk) external {
        require(isRegisteredBusiness[msg.sender], "Not a registered business");
        require(ownerOf(tokenId) == msg.sender, "Only NFT owner can update perks");
        nftDetails[tokenId].perk = newPerk;
    }

    // Override transfer function to enforce soulbound rules
    function _beforeTokenTransfer(address from, address to, uint256 tokenId) internal override(ERC721, ERC721Enumerable) {
    if (nftDetails[tokenId].isSoulbound) {
        require(from == address(0), "This NFT is soulbound and cannot be transferred");
    }
    super._beforeTokenTransfer(from, to, tokenId);
}


    // Function to allow owner to toggle soulbound status (only NFT owner can change it)
    function toggleSoulbound(uint256 tokenId) external {
        require(ownerOf(tokenId) == msg.sender, "Only NFT owner can change soulbound status");
        nftDetails[tokenId].isSoulbound = !nftDetails[tokenId].isSoulbound;
    }

    // Function to retrieve metadata for an NFT
    function getNFTMetadata(uint256 tokenId) external view returns (string memory, string memory, string memory, string memory, bool) {
        NFTMetadata memory metadata = nftDetails[tokenId];
        return (metadata.name, metadata.description, metadata.image, metadata.perk, metadata.isSoulbound);
    }

    // Withdraw function for contract owner
    function withdraw() public onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        
        (bool success, ) = payable(owner()).call{value: balance}("");
        require(success, "Withdrawal failed");
        
        emit Withdraw(balance, owner());
    }

    // Function to get all token IDs owned by an address
    function walletOfOwner(address _owner) public view returns (uint256[] memory) {
        uint256 ownerTokenCount = balanceOf(_owner);
        uint256[] memory tokenIds = new uint256[](ownerTokenCount);
        
        uint256 currentIndex = 0;
        for (uint256 i = 1; i <= totalSupply(); i++) {
            if (ownerOf(i) == _owner) {
                tokenIds[currentIndex] = i;
                currentIndex++;
            }
        }
        
        return tokenIds;
    }

    // Function to get token URI
    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_exists(tokenId), "URI query for nonexistent token");
        return string(abi.encodePacked(baseURI, tokenId.toString(), baseExtension));
    }

    // The following functions are required by Solidity for ERC721Enumerable
    function supportsInterface(bytes4 interfaceId) public view override(ERC721, ERC721Enumerable) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}