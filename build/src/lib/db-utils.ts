import { supabase, type User, type NFTCharacter, type NFTOwnership, type MarketplaceListing } from './supabase';

export async function getUserByWallet(walletAddress: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('wallet_address', walletAddress.toLowerCase())
    .maybeSingle();

  if (error) {
    console.error('Error fetching user:', error);
    return null;
  }

  return data;
}

export async function createOrUpdateUser(walletAddress: string, userData?: Partial<User>): Promise<User | null> {
  const existingUser = await getUserByWallet(walletAddress);

  if (existingUser) {
    const { data, error } = await supabase
      .from('users')
      .update({
        last_login_at: new Date().toISOString(),
        ...userData,
      })
      .eq('id', existingUser.id)
      .select()
      .single();

    if (error) {
      console.error('Error updating user:', error);
      return null;
    }

    return data;
  }

  const { data, error } = await supabase
    .from('users')
    .insert({
      wallet_address: walletAddress.toLowerCase(),
      ...userData,
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating user:', error);
    return null;
  }

  return data;
}

export async function getAllNFTCharacters(): Promise<NFTCharacter[]> {
  const { data, error } = await supabase
    .from('nft_characters')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching NFT characters:', error);
    return [];
  }

  return data || [];
}

export async function getNFTCharacterById(id: string): Promise<NFTCharacter | null> {
  const { data, error } = await supabase
    .from('nft_characters')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('Error fetching NFT character:', error);
    return null;
  }

  return data;
}

export async function getUserNFTs(userId: string): Promise<Array<NFTOwnership & { nft: NFTCharacter }>> {
  const { data, error } = await supabase
    .from('nft_ownership')
    .select(`
      *,
      nft:nft_characters(*)
    `)
    .eq('owner_id', userId)
    .order('acquired_at', { ascending: false });

  if (error) {
    console.error('Error fetching user NFTs:', error);
    return [];
  }

  return data || [];
}

export async function getMarketplaceListings(filters?: {
  status?: string;
  rarity?: string;
  minPrice?: number;
  maxPrice?: number;
}): Promise<Array<MarketplaceListing & { nft: NFTCharacter; seller: User }>> {
  let query = supabase
    .from('marketplace_listings')
    .select(`
      *,
      nft:nft_characters(*),
      seller:users(*)
    `);

  if (filters?.status) {
    query = query.eq('status', filters.status);
  }

  if (filters?.minPrice) {
    query = query.gte('price', filters.minPrice);
  }

  if (filters?.maxPrice) {
    query = query.lte('price', filters.maxPrice);
  }

  query = query.order('created_at', { ascending: false });

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching marketplace listings:', error);
    return [];
  }

  let results = data || [];

  if (filters?.rarity && results.length > 0) {
    results = results.filter((listing) => listing.nft?.rarity === filters.rarity);
  }

  return results;
}

export async function createMarketplaceListing(
  nftId: string,
  sellerId: string,
  ownershipId: string,
  price: number,
  listingType: string = 'fixed_price',
  expiresAt?: string
): Promise<MarketplaceListing | null> {
  const { data: ownershipData, error: ownershipError } = await supabase
    .from('nft_ownership')
    .update({ is_listed: true })
    .eq('id', ownershipId)
    .select()
    .single();

  if (ownershipError) {
    console.error('Error updating ownership:', ownershipError);
    return null;
  }

  const { data, error } = await supabase
    .from('marketplace_listings')
    .insert({
      nft_id: nftId,
      seller_id: sellerId,
      ownership_id: ownershipId,
      price,
      listing_type: listingType,
      expires_at: expiresAt,
      status: 'active',
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating marketplace listing:', error);
    return null;
  }

  return data;
}

export async function cancelMarketplaceListing(listingId: string, sellerId: string): Promise<boolean> {
  const { data: listing, error: fetchError } = await supabase
    .from('marketplace_listings')
    .select('ownership_id')
    .eq('id', listingId)
    .eq('seller_id', sellerId)
    .maybeSingle();

  if (fetchError || !listing) {
    console.error('Error fetching listing:', fetchError);
    return false;
  }

  await supabase
    .from('nft_ownership')
    .update({ is_listed: false })
    .eq('id', listing.ownership_id);

  const { error } = await supabase
    .from('marketplace_listings')
    .update({ status: 'cancelled' })
    .eq('id', listingId)
    .eq('seller_id', sellerId);

  if (error) {
    console.error('Error cancelling listing:', error);
    return false;
  }

  return true;
}

export async function checkWhitelistStatus(walletAddress: string): Promise<{
  isWhitelisted: boolean;
  allocation: number;
  claimed: number;
  remaining: number;
}> {
  const { data, error } = await supabase
    .from('whitelist')
    .select('*')
    .eq('wallet_address', walletAddress.toLowerCase())
    .eq('is_active', true)
    .maybeSingle();

  if (error || !data) {
    return {
      isWhitelisted: false,
      allocation: 0,
      claimed: 0,
      remaining: 0,
    };
  }

  return {
    isWhitelisted: true,
    allocation: data.allocation,
    claimed: data.claimed_count,
    remaining: data.allocation - data.claimed_count,
  };
}

export async function getTransactionHistory(userId: string) {
  const { data, error } = await supabase
    .from('transactions')
    .select(`
      *,
      nft:nft_characters(*),
      from_user:users!transactions_from_user_id_fkey(*),
      to_user:users!transactions_to_user_id_fkey(*)
    `)
    .or(`from_user_id.eq.${userId},to_user_id.eq.${userId}`)
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    console.error('Error fetching transaction history:', error);
    return [];
  }

  return data || [];
}

export async function addUserFavorite(userId: string, nftId: string): Promise<boolean> {
  const { error } = await supabase
    .from('user_favorites')
    .insert({
      user_id: userId,
      nft_id: nftId,
    });

  if (error) {
    console.error('Error adding favorite:', error);
    return false;
  }

  return true;
}

export async function removeUserFavorite(userId: string, nftId: string): Promise<boolean> {
  const { error } = await supabase
    .from('user_favorites')
    .delete()
    .eq('user_id', userId)
    .eq('nft_id', nftId);

  if (error) {
    console.error('Error removing favorite:', error);
    return false;
  }

  return true;
}

export async function getUserFavorites(userId: string) {
  const { data, error } = await supabase
    .from('user_favorites')
    .select(`
      *,
      nft:nft_characters(*)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching favorites:', error);
    return [];
  }

  return data || [];
}
