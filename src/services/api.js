import axios from 'axios';

const API_KEY = process.env.REACT_APP_NEWSDATA_API_KEY;
const BASE_URL = process.env.REACT_APP_NEWSDATA_BASE_URL || 'https://newsdata.io/api/1';

if (!API_KEY) {
  console.warn('⚠️ NewsData.io API key not found. Please set REACT_APP_NEWSDATA_API_KEY in .env file');
}

// Available cryptocurrency coins from NewsData.io API
export const CRYPTO_COINS = {
  "zrx": "0X",
  "1inch": "1Inch",
  "aave": "Aave",
  "elf": "Aelf",
  "aero": "Aerodrome Finance",
  "ai16z": "Ai16Z",
  "aioz": "Aioz Network",
  "akt": "Akash Network",
  "ach": "Alchemy Pay",
  "algo": "Algorand",
  "alt": "Altlayer",
  "amp": "Amp",
  "ankr": "Ankr",
  "ape": "Apecoin",
  "nft": "Nft Protocol",
  "api3": "Api3",
  "apt": "Aptos",
  "ant": "Aragon",
  "arb": "Arbitrum",
  "ardr": "Ardor",
  "arkm": "Arkham",
  "ar": "Arweave",
  "astr": "Astar",
  "audio": "Audius",
  "rep": "Augur",
  "avax": "Avalanche",
  "axl": "Axelar",
  "axs": "Axie Infinity",
  "band": "Band Protocol",
  "bat": "Basic Attention Token",
  "beam": "Beam",
  "bdx": "Beldex",
  "bico": "Biconomy",
  "bnb": "Binance Coin",
  "busd": "Busd",
  "btc": "Bitcoin",
  "bch": "Bitcoin Cash",
  "btg": "Bitcoin Gold",
  "bsv": "Bitcoin Sv",
  "bgb": "Bitget Token",
  "tao": "Bittensor",
  "btt": "Bittorrent",
  "blur": "Blur",
  "bonk": "Bonk",
  "bome": "Book Of Meme",
  "ada": "Cardano",
  "ctsi": "Cartesi",
  "celr": "Celer Network",
  "tia": "Celestia",
  "celo": "Celo",
  "cel": "Celsius",
  "link": "Chainlink",
  "chz": "Chiliz",
  "cvc": "Civic",
  "comp": "Compound Coin",
  "cfx": "Conflux Network",
  "cvx": "Convex Finance",
  "core": "Core",
  "atom": "Cosmos",
  "coti": "Coti",
  "cro": "Crypto.Com Coin",
  "crv": "Curve Dao Token",
  "dai": "Dai",
  "dash": "Dash",
  "mana": "Decentraland",
  "dcr": "Decred",
  "dfi": "Defichain",
  "dent": "Dent",
  "dexe": "Dexe",
  "dgb": "Digibyte",
  "doge": "Dogecoin",
  "elon": "Dogelon Mars",
  "wif": "Dogwifhat",
  "dydx": "Dydx",
  "dym": "Dymension",
  "egld": "Multiversx",
  "enj": "Enjin Coin",
  "eos": "Eos",
  "ena": "Ethena",
  "ethfi": "Ether.Fi",
  "eth": "Ethereum",
  "etc": "Ethereum Classic",
  "ens": "Ethereum Name Service",
  "ftm": "Fantom",
  "fet": "Fetch.Ai",
  "fil": "Filecoin",
  "fdusd": "First Digital Usd",
  "flr": "Flare",
  "floki": "Floki",
  "flow": "Flow",
  "flux": "Flux",
  "fxs": "Frax Share",
  "gala": "Gala",
  "gal": "Galxe",
  "gt": "Gatetoken",
  "gmt": "Gmt",
  "gno": "Gnosis",
  "gnt": "Golem",
  "one": "Harmony",
  "hbar": "Hedera Hashgraph",
  "hnt": "Helium",
  "hive": "Hive",
  "hot": "Holo",
  "zen": "Horizen",
  "ht": "Huobi Token",
  "icx": "Icon",
  "rlc": "Iexec Rlc",
  "ilv": "Illuvium",
  "imx": "Impact",
  "inj": "Injective Protocol",
  "icp": "Internet Computer",
  "iost": "Iost",
  "miota": "Iota",
  "iotx": "Iotex",
  "jasmy": "Jasmycoin",
  "jto": "Jito",
  "jup": "Jupiter",
  "jst": "Just",
  "kas": "Kaspa",
  "kava": "Kava",
  "klay": "Klaytn",
  "kcs": "Kucoin",
  "ksm": "Kusama",
  "knc": "Kyber Network",
  "leo": "Leo Tokens",
  "ldo": "Lido Dao",
  "steth": "Lido Staked Ether",
  "lsk": "Lisk",
  "ltc": "Litecoin",
  "lpt": "Livepeer",
  "lrc": "Loopring",
  "mkr": "Maker",
  "manta": "Manta Network",
  "mnt": "Mantle",
  "om": "Mantra",
  "mask": "Mask Network",
  "meme": "Memecoin",
  "metis": "Metis",
  "mina": "Mina",
  "xmr": "Monero",
  "glmr": "Moonbeam",
  "mx": "Mx",
  "near": "Near Protocol",
  "xem": "Nem",
  "neo": "Neo",
  "ckb": "Nervos Network",
  "nexo": "Nexo",
  "nmr": "Numeraire",
  "rose": "Oasis Network",
  "ocean": "Ocean Protocol",
  "okb": "Okb",
  "omg": "Omisego",
  "ondo": "Ondo",
  "ont": "Ontology",
  "op": "Optimism",
  "orbs": "Orbs",
  "osmo": "Osmosis",
  "cake": "Pancakeswap",
  "paxg": "Pax Gold",
  "pyusd": "Paypal Usd",
  "pendle": "Pendle",
  "pepe": "Pepe",
  "dot": "Polkadot",
  "matic": "Polygon",
  "popcat": "Popcat",
  "pyth": "Pyth Network",
  "qtum": "Qtum",
  "qnt": "Quant",
  "xrd": "Radix",
  "rvn": "Ravencoin",
  "ray": "Raydium",
  "rndr": "Render Token",
  "req": "Request Network",
  "rsr": "Reserve Rights",
  "rpl": "Rocket Pool",
  "ron": "Ronin",
  "sfp": "Safepal",
  "sand": "Sandbox",
  "sats": "Sats (Ordinals)",
  "scrt": "Secretcoin",
  "sei": "Sei",
  "shib": "Shiba Inu",
  "sc": "Siacoin",
  "agix": "Singularitynet",
  "skl": "Skale Network",
  "slp": "Smooth Love Potion",
  "snek": "Snek",
  "sol": "Solana",
  "stx": "Stacks",
  "xlm": "Stellar",
  "storj": "Storj",
  "sui": "Sui",
  "super": "Superverse",
  "sushi": "Sushi",
  "sxp": "Swipe",
  "snx": "Synthetix Network Token",
  "sys": "Syscoin",
  "tel": "Telcoin",
  "luna": "Terra",
  "lunc": "Terra Luna Classic",
  "usdt": "Tether",
  "xtz": "Tezos",
  "grt": "The Graph",
  "tfuel": "Theta Fuel",
  "theta": "Theta Token",
  "rune": "Thorchain",
  "ton": "Toncoin",
  "trx": "Tron",
  "tusd": "True Usd",
  "twt": "Trust Wallet Token",
  "uma": "Uma",
  "uni": "Uniswap",
  "usdc": "Usd Coin",
  "usdd": "Usdd",
  "usdp": "Usdp Stablecoin",
  "vet": "Vechain",
  "velo": "Velo",
  "venom": "Venom",
  "vtho": "Vethor Token",
  "waves": "Waves",
  "wemix": "Wemix",
  "woo": "Wootrade",
  "wld": "Worldcoin",
  "w": "Wormhole",
  "wbtc": "Wrapped Bitcoin",
  "xdc": "Xdc Network",
  "xrp": "Xrp",
  "yfi": "Yearn.Finance",
  "zec": "Zcash",
  "zeta": "Zetachain",
  "zil": "Zilliqa",
  "zora": "Zora"
};

// Supported countries for the `country` filter (ISO 3166-1 alpha-2 codes).
// NewsData.io covers 200+ countries; this is a curated subset for the demo UI.
export const COUNTRIES = {
  "us": "United States",
  "gb": "United Kingdom",
  "in": "India",
  "au": "Australia",
  "ca": "Canada",
  "de": "Germany",
  "fr": "France",
  "jp": "Japan",
  "cn": "China",
  "sg": "Singapore",
  "ae": "United Arab Emirates",
  "br": "Brazil",
  "kr": "South Korea",
  "ru": "Russia",
  "za": "South Africa",
  "ng": "Nigeria",
  "it": "Italy",
  "es": "Spain",
  "nl": "Netherlands",
  "ch": "Switzerland",
  "hk": "Hong Kong",
  "id": "Indonesia",
  "mx": "Mexico",
  "tr": "Turkey",
  "sa": "Saudi Arabia",
  "se": "Sweden",
  "pl": "Poland",
  "th": "Thailand",
  "vn": "Vietnam",
  "ph": "Philippines",
  "my": "Malaysia",
  "ar": "Argentina",
  "ie": "Ireland",
  "nz": "New Zealand",
  "pt": "Portugal",
  "il": "Israel",
  "eg": "Egypt",
  "pk": "Pakistan",
  "ua": "Ukraine"
};

/**
 * Fetch cryptocurrency news from NewsData.io
 * @param {Object} params - Query parameters
 * @param {string} params.page - Next page token
 * @param {Array<string>} params.coins - Array of coin keys (max 5)
 * @param {string} params.q - Search query
 * @param {string} params.country - Country code to filter by (e.g. 'us')
 * @returns {Promise} News data
 */
export const fetchCryptoNews = async (params = {}) => {
  try {
    const queryParams = {
      apikey: API_KEY,
      language: 'en',
    };

    // Add search query if provided
    if (params.q) {
      queryParams.q = params.q;
    }

    // Add coins if provided (max 5, comma-separated)
    if (params.coins && params.coins.length > 0) {
      queryParams.coin = params.coins.slice(0, 5).join(',');
    }

    // Add country filter if provided
    if (params.country) {
      queryParams.country = params.country;
    }

    // Add pagination token if provided
    if (params.page) {
      queryParams.page = params.page;
    }

    const response = await axios.get(`${BASE_URL}/crypto`, {
      params: queryParams
    });

    if (response.data.status !== 'success') {
      throw new Error(response.data.results?.message || 'Failed to fetch news');
    }

    return response.data;
  } catch (error) {
    if (error.response) {
      // Server responded with error
      throw new Error(error.response.data.results?.message || `API Error: ${error.response.status}`);
    } else if (error.request) {
      // Request made but no response
      throw new Error('Network error. Please check your connection.');
    } else {
      // Something else went wrong
      throw new Error(error.message || 'Failed to fetch news');
    }
  }
};

/**
 * Fetch news with specific cryptocurrency query
 * @param {string} coin - Cryptocurrency name (e.g., 'bitcoin', 'ethereum')
 * @returns {Promise} News data
 */
export const fetchCoinNews = async (coin) => {
  return fetchCryptoNews({ q: coin });
};

/**
 * Fetch news from specific country
 * @param {string} country - Country code (e.g., 'us', 'gb')
 * @returns {Promise} News data
 */
export const fetchCryptoNewsByCountry = async (country) => {
  return fetchCryptoNews({ country });
};

/**
 * Fetch full article content
 * @param {string} url - Article URL
 * @returns {Promise} Article content
 */
export const fetchArticleContent = async (url) => {
  // Note: This would require a separate endpoint or service
  // For now, return the URL
  return { url };
};
