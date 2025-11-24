# NFT Metadata Storage Options

## Storage Methods

### 1. IPFS (Recommended)
```json
{
  "name": "Character Name",
  "description": "Character description", 
  "image": "ipfs://QmHash/image.png",
  "attributes": [
    {"trait_type": "Rarity", "value": "Legendary"},
    {"trait_type": "Faction", "value": "World Council"}
  ]
}
```
- **Pros**: Decentralized, permanent, widely supported
- **Cons**: Requires IPFS pinning service

### 2. Arweave
```json
{
  "name": "Character Name",
  "image": "ar://transaction-id",
  "attributes": [...]
}
```
- **Pros**: Permanent storage, pay-once model
- **Cons**: Higher upfront cost

### 3. Centralized Server
```json
{
  "name": "Character Name", 
  "image": "https://yourdomain.com/images/1.png",
  "external_url": "https://yourdomain.com/nft/1"
}
```
- **Pros**: Fast, cheap, easy updates
- **Cons**: Not decentralized, can go offline

### 4. On-Chain (Contract Storage)
```solidity
struct NFTMetadata {
    string name;
    string description; 
    string image;
    string perk;
}
```
- **Pros**: Fully decentralized, permanent
- **Cons**: Very expensive for large data

### 5. Hybrid Approach (Current Implementation)
- **External**: Standard metadata on IPFS
- **On-Chain**: Loyalty features (perks, soulbound status)

## Complete Metadata Fields

### Core ERC-721 Standard
```json
{
  "name": "NFT Name",
  "description": "NFT Description", 
  "image": "Image URL/IPFS"
}
```

### OpenSea Extended Standard
```json
{
  "external_url": "https://website.com",
  "background_color": "000000",
  "animation_url": "video/audio URL",
  "youtube_url": "https://youtube.com/watch?v=...",
  "attributes": [
    {
      "trait_type": "Trait Name",
      "value": "Trait Value",
      "display_type": "boost_number|boost_percentage|number|date",
      "max_value": 100
    }
  ]
}
```

### Additional Platform Fields
```json
{
  "image_data": "SVG data URI",
  "image_url": "Alternative to image",
  "home_url": "Project homepage", 
  "tags": ["tag1", "tag2"],
  "content": {"mime": "text/html", "hash": "..."},
  "decimals": 18,
  "properties": {
    "files": [{"uri": "...", "type": "image/png"}],
    "category": "image|video|audio"
  }
}
```

### Gaming/Utility Specific
```json
{
  "stats": {
    "health": 100,
    "mana": 50,
    "strength": 75
  },
  "levels": {
    "level": 5,
    "experience": 1250
  },
  "unlockable_content": "Secret message for owner"
}
```

### Custom Fields
```json
{
  "custom_field": "Any value",
  "loyalty_points": 500,
  "membership_tier": "Gold",
  "expiry_date": "2025-12-31"
}
```

## Key Points

- Only `name`, `description`, `image` are required for basic display
- You can add **any custom fields** - platforms ignore unknown fields but preserve them
- **Recommendation**: Use IPFS for standard metadata + on-chain storage for loyalty program features
- External platforms will fetch metadata from `tokenURI()` function in your contract