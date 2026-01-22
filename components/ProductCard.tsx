import { Product } from "../types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border rounded p-4 bg-white shadow">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-cover rounded"
      />
      <h3 className="font-semibold text-zinc-950 mt-2">{product.title}</h3>
      <p className="text-sm text-zinc-950">{product.brand}</p>
      <p className="font-bold text-zinc-950 mt-2">${product.price}</p>
    </div>
  );
}
