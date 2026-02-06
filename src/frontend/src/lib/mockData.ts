export interface AccountListing {
  id: number;
  game: string;
  logo: string;
  rank: string;
  price: number;
  verified: boolean;
  // Mobile Legends specific
  heroes?: number;
  skins?: number;
  // Free Fire specific
  level?: number;
  diamonds?: number;
  // PUBG Mobile specific
  tier?: string;
  // Genshin Impact specific
  characters?: number;
  weapons?: number;
  // Valorant specific
  agents?: number;
  // COD Mobile specific
  weapons_cod?: number;
  // New extended fields
  specifications?: Record<string, string | number>;
  premiumAssets?: string[];
  loginType?: string;
  deliveryTime?: string;
  seller?: string;
  mainImage?: string;
  thumbnails?: string[];
}

export interface Transaction {
  orderId: string;
  status: 'Completed' | 'Pending' | 'Canceled';
  date: string;
  time: string;
  gameTitle: string;
  gameLogo: string;
  accountTitle: string;
  price: number;
  loginEmail?: string;
  password?: string;
}

export const allAccountListings: AccountListing[] = [
  {
    id: 1,
    game: 'Mobile Legends',
    logo: '/assets/generated/mobile-legends-logo.dim_200x200.png',
    rank: 'Mythic Glory',
    price: 149.99,
    heroes: 89,
    skins: 156,
    verified: true,
    specifications: {
      'Account Level': 89,
      'Rank': 'Mythic Glory',
      'Win Rate': '68%',
      'Total Heroes': 89,
      'Total Skins': 156,
      'Emblems': 'Max Level',
    },
    premiumAssets: [
      'Includes 12 Legendary Skins',
      'Max Level Emblems',
      '5 Limited Edition Skins',
      'All Season Skins Unlocked',
    ],
    loginType: 'Moonton Log',
    deliveryTime: 'Instant Delivery',
    seller: 'ProGamer123',
    mainImage: '/assets/generated/account-main-screenshot.dim_800x600.png',
    thumbnails: [
      '/assets/generated/account-main-screenshot.dim_800x600.png',
      '/assets/generated/account-skins-thumbnail.dim_200x150.png',
      '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
      '/assets/generated/account-stats-thumbnail.dim_200x150.png',
    ],
  },
  {
    id: 2,
    game: 'Free Fire',
    logo: '/assets/generated/free-fire-logo.dim_200x200.png',
    rank: 'Heroic',
    price: 89.99,
    level: 65,
    diamonds: 5000,
    verified: true,
    specifications: {
      'Account Level': 65,
      'Rank': 'Heroic',
      'Win Rate': '72%',
      'Total Diamonds': 5000,
      'Total Skins': 89,
      'Pets': 12,
    },
    premiumAssets: [
      '5000 Diamonds Included',
      '8 Elite Pass Skins',
      'Rare Character Bundles',
      'Premium Weapon Skins',
    ],
    loginType: 'Full Access',
    deliveryTime: 'Under 1 hour',
    seller: 'FFChampion',
    mainImage: '/assets/generated/account-main-screenshot.dim_800x600.png',
    thumbnails: [
      '/assets/generated/account-main-screenshot.dim_800x600.png',
      '/assets/generated/account-skins-thumbnail.dim_200x150.png',
      '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
      '/assets/generated/account-stats-thumbnail.dim_200x150.png',
    ],
  },
  {
    id: 3,
    game: 'PUBG Mobile',
    logo: '/assets/generated/pubg-mobile-logo.dim_200x200.png',
    rank: 'Conqueror',
    price: 199.99,
    tier: 'Season 25',
    skins: 78,
    verified: true,
    specifications: {
      'Account Level': 78,
      'Rank': 'Conqueror',
      'Win Rate': '65%',
      'K/D Ratio': '4.2',
      'Total Skins': 78,
      'Season': 'Season 25',
    },
    premiumAssets: [
      'Glacier M416 Skin',
      '15 Mythic Outfits',
      'Rare Vehicle Skins',
      'Season 25 Conqueror Frame',
    ],
    loginType: 'Full Access',
    deliveryTime: 'Instant Delivery',
    seller: 'PUBGPro',
    mainImage: '/assets/generated/account-main-screenshot.dim_800x600.png',
    thumbnails: [
      '/assets/generated/account-main-screenshot.dim_800x600.png',
      '/assets/generated/account-skins-thumbnail.dim_200x150.png',
      '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
      '/assets/generated/account-stats-thumbnail.dim_200x150.png',
    ],
  },
  {
    id: 4,
    game: 'Genshin Impact',
    logo: '/assets/generated/genshin-impact-logo.dim_200x200.png',
    rank: 'AR 58',
    price: 299.99,
    characters: 42,
    weapons: 67,
    verified: true,
    specifications: {
      'Adventure Rank': 58,
      'Total Characters': 42,
      '5-Star Characters': 18,
      'Total Weapons': 67,
      '5-Star Weapons': 12,
      'Primogems': 15000,
    },
    premiumAssets: [
      '18 Five-Star Characters',
      '12 Five-Star Weapons',
      '15,000 Primogems',
      'All Archons Unlocked',
      'C6 Limited Characters',
    ],
    loginType: 'Full Access',
    deliveryTime: 'Instant Delivery',
    seller: 'GenshinMaster',
    mainImage: '/assets/generated/account-main-screenshot.dim_800x600.png',
    thumbnails: [
      '/assets/generated/account-main-screenshot.dim_800x600.png',
      '/assets/generated/account-skins-thumbnail.dim_200x150.png',
      '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
      '/assets/generated/account-stats-thumbnail.dim_200x150.png',
    ],
  },
  {
    id: 5,
    game: 'Mobile Legends',
    logo: '/assets/generated/mobile-legends-logo.dim_200x200.png',
    rank: 'Mythical Immortal',
    price: 249.99,
    heroes: 112,
    skins: 203,
    verified: true,
    specifications: {
      'Account Level': 112,
      'Rank': 'Mythical Immortal',
      'Win Rate': '71%',
      'Total Heroes': 112,
      'Total Skins': 203,
      'Emblems': 'Max Level All',
    },
    premiumAssets: [
      'Includes 20 Legendary Skins',
      'All Emblems Max Level',
      '10 Limited Collector Skins',
      'All Heroes Unlocked',
    ],
    loginType: 'Moonton Log',
    deliveryTime: 'Instant Delivery',
    seller: 'MLBBKing',
    mainImage: '/assets/generated/account-main-screenshot.dim_800x600.png',
    thumbnails: [
      '/assets/generated/account-main-screenshot.dim_800x600.png',
      '/assets/generated/account-skins-thumbnail.dim_200x150.png',
      '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
      '/assets/generated/account-stats-thumbnail.dim_200x150.png',
    ],
  },
  {
    id: 6,
    game: 'Free Fire',
    logo: '/assets/generated/free-fire-logo.dim_200x200.png',
    rank: 'Grand Master',
    price: 129.99,
    level: 72,
    diamonds: 8000,
    verified: true,
    specifications: {
      'Account Level': 72,
      'Rank': 'Grand Master',
      'Win Rate': '75%',
      'Total Diamonds': 8000,
      'Total Skins': 112,
      'Pets': 15,
    },
    premiumAssets: [
      '8000 Diamonds Included',
      '12 Elite Pass Bundles',
      'Rare DJ Alok Character',
      'Premium Gun Skins Collection',
    ],
    loginType: 'Full Access',
    deliveryTime: 'Under 1 hour',
    seller: 'FFElite',
    mainImage: '/assets/generated/account-main-screenshot.dim_800x600.png',
    thumbnails: [
      '/assets/generated/account-main-screenshot.dim_800x600.png',
      '/assets/generated/account-skins-thumbnail.dim_200x150.png',
      '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
      '/assets/generated/account-stats-thumbnail.dim_200x150.png',
    ],
  },
  {
    id: 7,
    game: 'Genshin Impact',
    logo: '/assets/generated/genshin-impact-logo.dim_200x200.png',
    rank: 'AR 58 - C6 Characters',
    price: 299.99,
    characters: 45,
    weapons: 72,
    verified: true,
    specifications: {
      'Adventure Rank': 58,
      'Total Characters': 45,
      '5-Star Characters': 20,
      'Total Weapons': 72,
      '5-Star Weapons': 15,
      'Primogems': 20000,
    },
    premiumAssets: [
      '20 Five-Star Characters',
      '15 Five-Star Weapons',
      '20,000 Primogems',
      'Multiple C6 Characters',
      'All Limited Characters',
    ],
    loginType: 'Full Access',
    deliveryTime: 'Instant Delivery',
    seller: 'GenshinPro',
    mainImage: '/assets/generated/account-main-screenshot.dim_800x600.png',
    thumbnails: [
      '/assets/generated/account-main-screenshot.dim_800x600.png',
      '/assets/generated/account-skins-thumbnail.dim_200x150.png',
      '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
      '/assets/generated/account-stats-thumbnail.dim_200x150.png',
    ],
  },
  {
    id: 8,
    game: 'Valorant',
    logo: '/assets/generated/valorant-logo.dim_200x200.png',
    rank: 'Radiant',
    price: 349.99,
    agents: 21,
    skins: 89,
    verified: true,
    specifications: {
      'Account Level': 250,
      'Rank': 'Radiant',
      'Win Rate': '58%',
      'Total Agents': 21,
      'Total Skins': 89,
      'Radiant Points': 450,
    },
    premiumAssets: [
      'Includes 15 Premium Skin Bundles',
      'Rare Knife Skins',
      'All Agents Unlocked',
      'Radiant Rank Achievement',
    ],
    loginType: 'Full Access',
    deliveryTime: 'Instant Delivery',
    seller: 'ValMaster',
    mainImage: '/assets/generated/account-main-screenshot.dim_800x600.png',
    thumbnails: [
      '/assets/generated/account-main-screenshot.dim_800x600.png',
      '/assets/generated/account-skins-thumbnail.dim_200x150.png',
      '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
      '/assets/generated/account-stats-thumbnail.dim_200x150.png',
    ],
  },
  {
    id: 9,
    game: 'COD Mobile',
    logo: '/assets/generated/cod-mobile-logo.dim_200x200.png',
    rank: 'Legendary',
    price: 129.99,
    level: 150,
    weapons_cod: 95,
    verified: true,
    specifications: {
      'Account Level': 150,
      'Rank': 'Legendary',
      'Win Rate': '70%',
      'Total Weapons': 95,
      'Legendary Skins': 25,
      'CP Balance': 5000,
    },
    premiumAssets: [
      '25 Legendary Weapon Skins',
      '5000 CP Balance',
      'Rare Character Skins',
      'All Battle Pass Rewards',
    ],
    loginType: 'Full Access',
    deliveryTime: 'Under 1 hour',
    seller: 'CODElite',
    mainImage: '/assets/generated/account-main-screenshot.dim_800x600.png',
    thumbnails: [
      '/assets/generated/account-main-screenshot.dim_800x600.png',
      '/assets/generated/account-skins-thumbnail.dim_200x150.png',
      '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
      '/assets/generated/account-stats-thumbnail.dim_200x150.png',
    ],
  },
  {
    id: 10,
    game: 'PUBG Mobile',
    logo: '/assets/generated/pubg-mobile-logo.dim_200x200.png',
    rank: 'Ace',
    price: 159.99,
    tier: 'Season 26',
    skins: 92,
    verified: true,
    specifications: {
      'Account Level': 92,
      'Rank': 'Ace',
      'Win Rate': '68%',
      'K/D Ratio': '3.8',
      'Total Skins': 92,
      'Season': 'Season 26',
    },
    premiumAssets: [
      'Fool M416 Skin',
      '18 Mythic Outfits',
      'Rare Helmet Skins',
      'Season 26 Ace Frame',
    ],
    loginType: 'Full Access',
    deliveryTime: 'Instant Delivery',
    seller: 'PUBGAce',
    mainImage: '/assets/generated/account-main-screenshot.dim_800x600.png',
    thumbnails: [
      '/assets/generated/account-main-screenshot.dim_800x600.png',
      '/assets/generated/account-skins-thumbnail.dim_200x150.png',
      '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
      '/assets/generated/account-stats-thumbnail.dim_200x150.png',
    ],
  },
  {
    id: 11,
    game: 'Mobile Legends',
    logo: '/assets/generated/mobile-legends-logo.dim_200x200.png',
    rank: 'Legend',
    price: 79.99,
    heroes: 65,
    skins: 98,
    verified: true,
    specifications: {
      'Account Level': 65,
      'Rank': 'Legend',
      'Win Rate': '64%',
      'Total Heroes': 65,
      'Total Skins': 98,
      'Emblems': 'Level 50+',
    },
    premiumAssets: [
      'Includes 8 Legendary Skins',
      'High Level Emblems',
      '3 Limited Edition Skins',
      'Multiple Epic Skins',
    ],
    loginType: 'Moonton Log',
    deliveryTime: 'Under 1 hour',
    seller: 'MLBBSeller',
    mainImage: '/assets/generated/account-main-screenshot.dim_800x600.png',
    thumbnails: [
      '/assets/generated/account-main-screenshot.dim_800x600.png',
      '/assets/generated/account-skins-thumbnail.dim_200x150.png',
      '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
      '/assets/generated/account-stats-thumbnail.dim_200x150.png',
    ],
  },
  {
    id: 12,
    game: 'Free Fire',
    logo: '/assets/generated/free-fire-logo.dim_200x200.png',
    rank: 'Master',
    price: 69.99,
    level: 58,
    diamonds: 3500,
    verified: true,
    specifications: {
      'Account Level': 58,
      'Rank': 'Master',
      'Win Rate': '69%',
      'Total Diamonds': 3500,
      'Total Skins': 65,
      'Pets': 8,
    },
    premiumAssets: [
      '3500 Diamonds Included',
      '5 Elite Pass Skins',
      'Rare Character Skins',
      'Premium Backpack Skins',
    ],
    loginType: 'Monsep',
    deliveryTime: 'Under 1 hour',
    seller: 'FFTrader',
    mainImage: '/assets/generated/account-main-screenshot.dim_800x600.png',
    thumbnails: [
      '/assets/generated/account-main-screenshot.dim_800x600.png',
      '/assets/generated/account-skins-thumbnail.dim_200x150.png',
      '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
      '/assets/generated/account-stats-thumbnail.dim_200x150.png',
    ],
  },
];

export const mockTransactions: Transaction[] = [
  {
    orderId: '#VB-10293',
    status: 'Completed',
    date: 'January 15, 2026',
    time: '2:45 PM',
    gameTitle: 'Mobile Legends',
    gameLogo: '/assets/generated/mobile-legends-logo.dim_200x200.png',
    accountTitle: 'Mythic Glory Account - 89 Heroes, 156 Skins',
    price: 149.99,
    loginEmail: 'mlbb_mythic_89@gameaccount.com',
    password: 'SecurePass2026!ML',
  },
  {
    orderId: '#VB-10292',
    status: 'Pending',
    date: 'January 14, 2026',
    time: '11:30 AM',
    gameTitle: 'Genshin Impact',
    gameLogo: '/assets/generated/genshin-impact-logo.dim_200x200.png',
    accountTitle: 'AR 58 - 42 Characters, 67 Weapons',
    price: 299.99,
  },
  {
    orderId: '#VB-10291',
    status: 'Completed',
    date: 'January 12, 2026',
    time: '4:20 PM',
    gameTitle: 'PUBG Mobile',
    gameLogo: '/assets/generated/pubg-mobile-logo.dim_200x200.png',
    accountTitle: 'Conqueror Account - Season 25',
    price: 199.99,
    loginEmail: 'pubg_conqueror_s25@gameaccount.com',
    password: 'Conqueror#2026PUBG',
  },
  {
    orderId: '#VB-10290',
    status: 'Canceled',
    date: 'January 10, 2026',
    time: '9:15 AM',
    gameTitle: 'Free Fire',
    gameLogo: '/assets/generated/free-fire-logo.dim_200x200.png',
    accountTitle: 'Heroic Rank - 5000 Diamonds',
    price: 89.99,
  },
  {
    orderId: '#VB-10289',
    status: 'Completed',
    date: 'January 8, 2026',
    time: '6:50 PM',
    gameTitle: 'Valorant',
    gameLogo: '/assets/generated/valorant-logo.dim_200x200.png',
    accountTitle: 'Radiant Account - 21 Agents, 89 Skins',
    price: 349.99,
    loginEmail: 'valorant_radiant_21@gameaccount.com',
    password: 'RadiantVAL!2026',
  },
  {
    orderId: '#VB-10288',
    status: 'Completed',
    date: 'January 5, 2026',
    time: '1:35 PM',
    gameTitle: 'COD Mobile',
    gameLogo: '/assets/generated/cod-mobile-logo.dim_200x200.png',
    accountTitle: 'Legendary Rank - 95 Weapons',
    price: 129.99,
    loginEmail: 'codm_legendary_95@gameaccount.com',
    password: 'CODLegend@2026',
  },
  {
    orderId: '#VB-10287',
    status: 'Pending',
    date: 'January 3, 2026',
    time: '10:10 AM',
    gameTitle: 'Mobile Legends',
    gameLogo: '/assets/generated/mobile-legends-logo.dim_200x200.png',
    accountTitle: 'Mythical Immortal - 112 Heroes',
    price: 249.99,
  },
  {
    orderId: '#VB-10286',
    status: 'Completed',
    date: 'December 30, 2025',
    time: '3:25 PM',
    gameTitle: 'Free Fire',
    gameLogo: '/assets/generated/free-fire-logo.dim_200x200.png',
    accountTitle: 'Grand Master - 8000 Diamonds',
    price: 129.99,
    loginEmail: 'freefire_gm_8k@gameaccount.com',
    password: 'GrandMaster#FF2025',
  },
];

export function filterListings(
  listings: AccountListing[],
  searchQuery: string,
  gameFilter: string,
  priceRange: string
): AccountListing[] {
  let filtered = [...listings];

  // Apply search filter (case-insensitive)
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase().trim();
    filtered = filtered.filter((listing) => {
      const gameMatch = listing.game.toLowerCase().includes(query);
      const rankMatch = listing.rank.toLowerCase().includes(query);
      const priceMatch = listing.price.toString().includes(query);
      return gameMatch || rankMatch || priceMatch;
    });
  }

  // Apply game filter
  if (gameFilter && gameFilter !== 'all') {
    filtered = filtered.filter((listing) => 
      listing.game.toLowerCase().replace(/\s+/g, '-') === gameFilter
    );
  }

  // Apply price range filter
  if (priceRange && priceRange !== 'all') {
    filtered = filtered.filter((listing) => {
      if (priceRange === '0-100') return listing.price <= 100;
      if (priceRange === '100-200') return listing.price > 100 && listing.price <= 200;
      if (priceRange === '200-300') return listing.price > 200 && listing.price <= 300;
      if (priceRange === '300+') return listing.price > 300;
      return true;
    });
  }

  return filtered;
}
