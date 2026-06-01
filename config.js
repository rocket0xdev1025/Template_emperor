/** Ethereum mainnet contract — all buy/chart links derive from this address */
const TOKEN_CA = "0xDC52c225C4D7c4157586182a8F23C2Ef8ecab75C";

const CHAIN = "ethereum";

const LINKS = {
  x: "https://x.com/TrumpiusEmperor",
  uniswapBuy(ca = TOKEN_CA) {
    if (!ca) return "https://app.uniswap.org/";
    return `https://app.uniswap.org/swap?chain=mainnet&outputCurrency=${ca}`;
  },
  etherscan(ca = TOKEN_CA) {
    if (!ca) return "https://etherscan.io/";
    return `https://etherscan.io/token/${ca}`;
  },
  dexscreener(ca = TOKEN_CA) {
    if (!ca) return `https://dexscreener.com/${CHAIN}`;
    return `https://dexscreener.com/${CHAIN}/${ca}`;
  },
  dexscreenerEmbed(ca = TOKEN_CA) {
    if (!ca) return "";
    return `https://dexscreener.com/${CHAIN}/${ca}?embed=1&theme=dark&trades=1&info=0`;
  },
};
