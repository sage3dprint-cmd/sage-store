
export type StoreProduct = {
  id: string;
  name: string;
  price: number;
  symbol: string;
};

export const products: Record<string, StoreProduct> = {
  "aura-lamp": {
    id: "aura-lamp",
    name: "Aura Table Lamp",
    price: 59.90,
    symbol: "◉",
  },

  "watch-stand": {
    id: "watch-stand",
    name: "Minimal Watch Stand",
    price: 24.90,
    symbol: "◇",
  },

  "sculptural-vase": {
    id: "sculptural-vase",
    name: "Sculptural Vase",
    price: 34.90,
    symbol: "△",
  },
};
