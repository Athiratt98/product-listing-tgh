import axios from "axios";
import { Product } from "../types/product";

const LIMIT = 10;

export const fetchProducts = async ({ pageParam = 0, queryKey }: any) => {
  const [, { search, sortBy }] = queryKey;

  const skip = pageParam * LIMIT;

  const url = search
    ? `https://dummyjson.com/products/search?q=${search}&limit=${LIMIT}&skip=${skip}`
    : `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`;

  const res = await axios.get(url);

  let products: Product[] = res.data.products;

  if (sortBy === "price") {
    products = products.sort((a, b) => a.price - b.price);
  } else if (sortBy === "name") {
    products = products.sort((a, b) => a.title.localeCompare(b.title));
  }

  return {
    products,
    nextPage: res.data.total > skip + LIMIT ? pageParam + 1 : undefined,
  };
};
