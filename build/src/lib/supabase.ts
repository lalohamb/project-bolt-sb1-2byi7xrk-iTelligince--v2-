import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface User {
  id: string;
  wallet_address: string;
  email?: string;
  username?: string;
  avatar_url?: string;
  bio?: string;
  created_at: string;
  last_login_at: string;
  total_spent: number;
  is_verified: boolean;
  is_whitelisted: boolean;
}

export interface NFTCharacter {
  id: string;
  token_id?: number;
  name: string;
  role: string;
  rarity: string;
  faction?: string;
  image_url: string;
  metadata_uri?: string;
  backstory?: string;
  attributes: Array<{ trait: string; value: string }>;
  stats: { power?: number; speed?: number; influence?: number };
  contract_address?: string;
  total_supply: number;
  minted_count: number;
  created_at: string;
  is_active: boolean;
}

export interface NFTOwnership {
  id: string;
  nft_id: string;
  owner_id: string;
  token_id: number;
  acquired_at: string;
  acquisition_type: string;
  acquisition_price: number;
  is_listed: boolean;
  updated_at: string;
}

export interface Transaction {
  id: string;
  nft_id?: string;
  from_user_id?: string;
  to_user_id?: string;
  transaction_type: string;
  price?: number;
  gas_fee?: number;
  transaction_hash?: string;
  block_number?: number;
  status: string;
  created_at: string;
  completed_at?: string;
}

export interface MarketplaceListing {
  id: string;
  nft_id: string;
  seller_id: string;
  ownership_id: string;
  listing_type: string;
  price: number;
  starting_price?: number;
  reserve_price?: number;
  highest_bid?: number;
  highest_bidder_id?: string;
  starts_at: string;
  expires_at?: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface MarketplaceOffer {
  id: string;
  nft_id: string;
  listing_id?: string;
  buyer_id: string;
  seller_id: string;
  offer_price: number;
  status: string;
  expires_at?: string;
  created_at: string;
  responded_at?: string;
}

export interface Whitelist {
  id: string;
  user_id?: string;
  wallet_address: string;
  allocation: number;
  claimed_count: number;
  whitelist_tier: string;
  expires_at?: string;
  created_at: string;
  is_active: boolean;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_type: string;
  achievement_name: string;
  description?: string;
  icon_url?: string;
  earned_at: string;
}
