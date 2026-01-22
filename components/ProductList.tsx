"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import InfiniteScroll from "react-infinite-scroll-component";
import { fetchProducts } from "../lib/api";
import ProductCard from "./ProductCard";

export default function ProductList({
  search,
  sortBy,
}: {
  search: string;
  sortBy: string;
}) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ["products", { search, sortBy }],
    queryFn: fetchProducts,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 0,
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {(error as any).message}</p>;

  const products = data?.pages.flatMap((page) => page.products) || [];

  return (
    <InfiniteScroll
      dataLength={products.length}
      next={fetchNextPage}
      hasMore={!!hasNextPage}
      loader={<h4>Loading more...</h4>}
      endMessage={<p>No more products</p>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {isFetchingNextPage && <p>Loading more...</p>}
    </InfiniteScroll>
  );
}
