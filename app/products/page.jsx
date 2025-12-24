'use client';

import { useGetProductsQuery } from '../../store/productApi';
import { useMemo, useState } from 'react';
import Link from 'next/link';

export default function ProductsPage() {
  const { data: products, isLoading, error } = useGetProductsQuery();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    return products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        !selectedCategory || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  const categories = useMemo(() => {
    if (!products) return [];
    return [...new Set(products.map((p) => p.category))];
  }, [products]);

  if (isLoading)
    return <p className="p-20 mx-auto w-fit">Loading...</p>;

  if (error)
    return (
      <p className="text-red-600 p-20 mx-auto w-fit">
        Error loading products
      </p>
    );

  if (!products?.length) return <p>No products found</p>;

  return (
    <>
      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded my-8 mx-auto w-96 flex"
      />

      {/* Categories */}
      <div className="flex justify-center flex-wrap gap-2 mb-8">
        <button
          onClick={() => setSelectedCategory('')}
          className={`px-3 py-1 rounded ${
            selectedCategory === ''
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200'
          }`}
        >
          All
        </button>

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 py-1 rounded ${
              selectedCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products */}
      {filteredProducts.length > 0 ? (
        <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="border p-3 rounded shadow flex flex-col"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-contain"
              />

              <h2 className="font-bold mt-2 line-clamp-2">
                {product.title}
              </h2>

              <p className="text-gray-600 mb-2">
                {product.price} $
              </p>

              <p className="text-sm text-gray-500 mb-2">
                {product.category}
              </p>

              <div className="mt-auto flex gap-2">
                <Link
                  href={`/products/${product.id}`}
                  className="flex-1 text-center bg-gray-200 py-2 rounded hover:bg-gray-300"
                >
                  View
                </Link>

                <Link
                  href={`/products/${product.id}/edit`}
                  className="flex-1 text-center bg-blue-600 py-2 text-white rounded hover:bg-blue-700"
                >
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-20">
          No products match your search
        </p>
      )}

      <Link
        href="/products/add"
        className="w-fit mx-auto py-4 px-12 bg-blue-700 rounded flex text-white my-20"
      >
        Add Product
      </Link>
    </>
  );
}
