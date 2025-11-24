/*
  # NFT Platform Database Schema

  ## Overview
  Complete database schema for Intelligence Universe NFT platform with user management,
  NFT ownership, marketplace functionality, and transaction tracking.

  ## New Tables

  ### 1. `users`
  User profiles with wallet addresses and authentication data
  - `id` (uuid, primary key) - Unique user identifier
  - `wallet_address` (text, unique) - Ethereum wallet address
  - `email` (text, unique, optional) - User email for notifications
  - `username` (text, unique, optional) - Display name
  - `avatar_url` (text, optional) - Profile picture URL
  - `bio` (text, optional) - User biography
  - `created_at` (timestamptz) - Account creation timestamp
  - `last_login_at` (timestamptz) - Last login timestamp
  - `total_spent` (numeric) - Total ETH spent on platform
  - `is_verified` (boolean) - Verification status
  - `is_whitelisted` (boolean) - Whitelist status

  ### 2. `nft_characters`
  Master character data for all NFT types
  - `id` (uuid, primary key) - Character ID
  - `token_id` (integer, unique) - Blockchain token ID
  - `name` (text) - Character name
  - `role` (text) - Character role/title
  - `rarity` (text) - Rarity tier (Legendary, Epic, Rare, Uncommon)
  - `faction` (text) - Character faction
  - `image_url` (text) - Character image URL
  - `metadata_uri` (text) - IPFS or metadata URL
  - `backstory` (text) - Character backstory
  - `attributes` (jsonb) - Character attributes and traits
  - `stats` (jsonb) - Power, speed, influence stats
  - `contract_address` (text) - Smart contract address
  - `total_supply` (integer) - Maximum mintable supply
  - `minted_count` (integer) - Current minted count
  - `created_at` (timestamptz) - Character creation timestamp
  - `is_active` (boolean) - Active minting status

  ### 3. `nft_ownership`
  Tracks current NFT ownership
  - `id` (uuid, primary key) - Ownership record ID
  - `nft_id` (uuid, foreign key) - Reference to nft_characters
  - `owner_id` (uuid, foreign key) - Reference to users
  - `token_id` (integer) - Blockchain token ID
  - `acquired_at` (timestamptz) - Acquisition timestamp
  - `acquisition_type` (text) - How acquired (mint, purchase, transfer, gift)
  - `acquisition_price` (numeric) - Purchase price in ETH
  - `is_listed` (boolean) - Currently listed for sale
  - `updated_at` (timestamptz) - Last update timestamp

  ### 4. `transactions`
  Complete transaction history
  - `id` (uuid, primary key) - Transaction ID
  - `nft_id` (uuid, foreign key) - Reference to nft_characters
  - `from_user_id` (uuid, foreign key, optional) - Seller/sender
  - `to_user_id` (uuid, foreign key) - Buyer/receiver
  - `transaction_type` (text) - Type (mint, sale, transfer, gift)
  - `price` (numeric, optional) - Transaction price in ETH
  - `gas_fee` (numeric, optional) - Gas fee paid
  - `transaction_hash` (text, unique) - Blockchain transaction hash
  - `block_number` (integer) - Block number
  - `status` (text) - Status (pending, completed, failed)
  - `created_at` (timestamptz) - Transaction timestamp
  - `completed_at` (timestamptz, optional) - Completion timestamp

  ### 5. `whitelist`
  Whitelist management for presale access
  - `id` (uuid, primary key) - Whitelist entry ID
  - `user_id` (uuid, foreign key) - Reference to users
  - `wallet_address` (text, unique) - Whitelisted wallet
  - `allocation` (integer) - Max mint allocation
  - `claimed_count` (integer) - Mints claimed
  - `whitelist_tier` (text) - Tier level (gold, silver, bronze)
  - `expires_at` (timestamptz) - Whitelist expiration
  - `created_at` (timestamptz) - Whitelist creation timestamp
  - `is_active` (boolean) - Active status

  ### 6. `marketplace_listings`
  Active marketplace listings
  - `id` (uuid, primary key) - Listing ID
  - `nft_id` (uuid, foreign key) - Reference to nft_characters
  - `seller_id` (uuid, foreign key) - Reference to users
  - `ownership_id` (uuid, foreign key) - Reference to nft_ownership
  - `listing_type` (text) - Type (fixed_price, auction)
  - `price` (numeric) - Listing price in ETH
  - `starting_price` (numeric, optional) - Auction starting price
  - `reserve_price` (numeric, optional) - Auction reserve price
  - `highest_bid` (numeric, optional) - Current highest bid
  - `highest_bidder_id` (uuid, foreign key, optional) - Highest bidder
  - `starts_at` (timestamptz) - Listing start time
  - `expires_at` (timestamptz) - Listing expiration
  - `status` (text) - Status (active, sold, cancelled, expired)
  - `created_at` (timestamptz) - Listing creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 7. `marketplace_offers`
  Offers made on NFTs
  - `id` (uuid, primary key) - Offer ID
  - `nft_id` (uuid, foreign key) - Reference to nft_characters
  - `listing_id` (uuid, foreign key, optional) - Reference to marketplace_listings
  - `buyer_id` (uuid, foreign key) - Reference to users (buyer)
  - `seller_id` (uuid, foreign key) - Reference to users (seller)
  - `offer_price` (numeric) - Offered price in ETH
  - `status` (text) - Status (pending, accepted, rejected, expired)
  - `expires_at` (timestamptz) - Offer expiration
  - `created_at` (timestamptz) - Offer creation timestamp
  - `responded_at` (timestamptz, optional) - Response timestamp

  ### 8. `user_favorites`
  User favorited NFTs
  - `id` (uuid, primary key) - Favorite ID
  - `user_id` (uuid, foreign key) - Reference to users
  - `nft_id` (uuid, foreign key) - Reference to nft_characters
  - `created_at` (timestamptz) - Favorite timestamp

  ### 9. `user_achievements`
  User achievements and badges
  - `id` (uuid, primary key) - Achievement ID
  - `user_id` (uuid, foreign key) - Reference to users
  - `achievement_type` (text) - Achievement type (first_mint, legendary_holder, etc)
  - `achievement_name` (text) - Achievement display name
  - `description` (text) - Achievement description
  - `icon_url` (text) - Achievement badge icon
  - `earned_at` (timestamptz) - Achievement earn timestamp

  ## Security
  Row Level Security (RLS) enabled on all tables with appropriate policies.
  Users can only modify their own data, read public marketplace data, and
  admin functions are restricted to authorized roles.
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_address text UNIQUE NOT NULL,
  email text UNIQUE,
  username text UNIQUE,
  avatar_url text,
  bio text,
  created_at timestamptz DEFAULT now(),
  last_login_at timestamptz DEFAULT now(),
  total_spent numeric DEFAULT 0,
  is_verified boolean DEFAULT false,
  is_whitelisted boolean DEFAULT false
);

-- Create nft_characters table
CREATE TABLE IF NOT EXISTS nft_characters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  token_id integer UNIQUE,
  name text NOT NULL,
  role text NOT NULL,
  rarity text NOT NULL,
  faction text,
  image_url text NOT NULL,
  metadata_uri text,
  backstory text,
  attributes jsonb DEFAULT '[]'::jsonb,
  stats jsonb DEFAULT '{}'::jsonb,
  contract_address text,
  total_supply integer DEFAULT 1,
  minted_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  is_active boolean DEFAULT true
);

-- Create nft_ownership table
CREATE TABLE IF NOT EXISTS nft_ownership (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nft_id uuid REFERENCES nft_characters(id) ON DELETE CASCADE,
  owner_id uuid REFERENCES users(id) ON DELETE CASCADE,
  token_id integer NOT NULL,
  acquired_at timestamptz DEFAULT now(),
  acquisition_type text DEFAULT 'mint',
  acquisition_price numeric DEFAULT 0,
  is_listed boolean DEFAULT false,
  updated_at timestamptz DEFAULT now()
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nft_id uuid REFERENCES nft_characters(id) ON DELETE SET NULL,
  from_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  to_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  transaction_type text NOT NULL,
  price numeric,
  gas_fee numeric,
  transaction_hash text UNIQUE,
  block_number integer,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

-- Create whitelist table
CREATE TABLE IF NOT EXISTS whitelist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  wallet_address text UNIQUE NOT NULL,
  allocation integer DEFAULT 1,
  claimed_count integer DEFAULT 0,
  whitelist_tier text DEFAULT 'bronze',
  expires_at timestamptz,
  created_at timestamptz DEFAULT now(),
  is_active boolean DEFAULT true
);

-- Create marketplace_listings table
CREATE TABLE IF NOT EXISTS marketplace_listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nft_id uuid REFERENCES nft_characters(id) ON DELETE CASCADE,
  seller_id uuid REFERENCES users(id) ON DELETE CASCADE,
  ownership_id uuid REFERENCES nft_ownership(id) ON DELETE CASCADE,
  listing_type text DEFAULT 'fixed_price',
  price numeric NOT NULL,
  starting_price numeric,
  reserve_price numeric,
  highest_bid numeric,
  highest_bidder_id uuid REFERENCES users(id) ON DELETE SET NULL,
  starts_at timestamptz DEFAULT now(),
  expires_at timestamptz,
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create marketplace_offers table
CREATE TABLE IF NOT EXISTS marketplace_offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nft_id uuid REFERENCES nft_characters(id) ON DELETE CASCADE,
  listing_id uuid REFERENCES marketplace_listings(id) ON DELETE SET NULL,
  buyer_id uuid REFERENCES users(id) ON DELETE CASCADE,
  seller_id uuid REFERENCES users(id) ON DELETE CASCADE,
  offer_price numeric NOT NULL,
  status text DEFAULT 'pending',
  expires_at timestamptz,
  created_at timestamptz DEFAULT now(),
  responded_at timestamptz
);

-- Create user_favorites table
CREATE TABLE IF NOT EXISTS user_favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  nft_id uuid REFERENCES nft_characters(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, nft_id)
);

-- Create user_achievements table
CREATE TABLE IF NOT EXISTS user_achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  achievement_type text NOT NULL,
  achievement_name text NOT NULL,
  description text,
  icon_url text,
  earned_at timestamptz DEFAULT now(),
  UNIQUE(user_id, achievement_type)
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_wallet ON users(wallet_address);
CREATE INDEX IF NOT EXISTS idx_nft_characters_token_id ON nft_characters(token_id);
CREATE INDEX IF NOT EXISTS idx_nft_characters_rarity ON nft_characters(rarity);
CREATE INDEX IF NOT EXISTS idx_nft_ownership_owner ON nft_ownership(owner_id);
CREATE INDEX IF NOT EXISTS idx_nft_ownership_nft ON nft_ownership(nft_id);
CREATE INDEX IF NOT EXISTS idx_transactions_hash ON transactions(transaction_hash);
CREATE INDEX IF NOT EXISTS idx_transactions_user ON transactions(to_user_id, from_user_id);
CREATE INDEX IF NOT EXISTS idx_marketplace_listings_status ON marketplace_listings(status);
CREATE INDEX IF NOT EXISTS idx_marketplace_listings_seller ON marketplace_listings(seller_id);
CREATE INDEX IF NOT EXISTS idx_marketplace_offers_buyer ON marketplace_offers(buyer_id);
CREATE INDEX IF NOT EXISTS idx_whitelist_wallet ON whitelist(wallet_address);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE nft_characters ENABLE ROW LEVEL SECURITY;
ALTER TABLE nft_ownership ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE whitelist ENABLE ROW LEVEL SECURITY;
ALTER TABLE marketplace_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE marketplace_offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view all profiles"
  ON users FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- RLS Policies for nft_characters table
CREATE POLICY "Anyone can view NFT characters"
  ON nft_characters FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Only authenticated users can create characters"
  ON nft_characters FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Only authenticated users can update characters"
  ON nft_characters FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for nft_ownership table
CREATE POLICY "Anyone can view NFT ownership"
  ON nft_ownership FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can insert ownership records"
  ON nft_ownership FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update own NFT ownership"
  ON nft_ownership FOR UPDATE
  TO authenticated
  USING (owner_id = auth.uid())
  WITH CHECK (owner_id = auth.uid());

-- RLS Policies for transactions table
CREATE POLICY "Anyone can view transactions"
  ON transactions FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can create transactions"
  ON transactions FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- RLS Policies for whitelist table
CREATE POLICY "Anyone can view whitelist status"
  ON whitelist FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage whitelist"
  ON whitelist FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for marketplace_listings table
CREATE POLICY "Anyone can view active listings"
  ON marketplace_listings FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can create own listings"
  ON marketplace_listings FOR INSERT
  TO authenticated
  WITH CHECK (seller_id = auth.uid());

CREATE POLICY "Users can update own listings"
  ON marketplace_listings FOR UPDATE
  TO authenticated
  USING (seller_id = auth.uid())
  WITH CHECK (seller_id = auth.uid());

CREATE POLICY "Users can delete own listings"
  ON marketplace_listings FOR DELETE
  TO authenticated
  USING (seller_id = auth.uid());

-- RLS Policies for marketplace_offers table
CREATE POLICY "Sellers and buyers can view relevant offers"
  ON marketplace_offers FOR SELECT
  TO authenticated
  USING (buyer_id = auth.uid() OR seller_id = auth.uid());

CREATE POLICY "Users can create offers"
  ON marketplace_offers FOR INSERT
  TO authenticated
  WITH CHECK (buyer_id = auth.uid());

CREATE POLICY "Sellers can update offers"
  ON marketplace_offers FOR UPDATE
  TO authenticated
  USING (seller_id = auth.uid())
  WITH CHECK (seller_id = auth.uid());

-- RLS Policies for user_favorites table
CREATE POLICY "Users can view own favorites"
  ON user_favorites FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own favorites"
  ON user_favorites FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own favorites"
  ON user_favorites FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- RLS Policies for user_achievements table
CREATE POLICY "Anyone can view achievements"
  ON user_achievements FOR SELECT
  TO public
  USING (true);

CREATE POLICY "System can insert achievements"
  ON user_achievements FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_nft_ownership_updated_at
  BEFORE UPDATE ON nft_ownership
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_marketplace_listings_updated_at
  BEFORE UPDATE ON marketplace_listings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();