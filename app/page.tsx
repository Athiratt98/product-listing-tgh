"use client";

import { useEffect, useState } from "react";
import ProductList from "../components/ProductList";
import { SortOption } from "@/types/product";

export default function Home() {
  const [search, setSearch] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("price");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  setSortBy(e.target.value as SortOption);
};

  return (
    <div className="min-h-screen bg-zinc-800">
      <div className="container mx-auto p-4">
        {/* Search + Sort */}
        <div className="flex flex-col md:flex-row gap-4  mb-4">
          <input
            className="border p-2 rounded w-full"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border p-2 rounded bg-zinc=700 text-zinc-50"
            value={sortBy}
            onChange={handleSortChange}
          >
            <option className="bg-zinc=700 text-zinc-50" value="price">Sort by Price</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>

        <ProductList search={debouncedSearch} sortBy={sortBy} />
      </div>
    </div>
  );
}
