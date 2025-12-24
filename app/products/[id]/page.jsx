'use client';

import { useParams, useRouter } from 'next/navigation';
import { useGetProductByIdQuery } from '../../../store/productApi';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const safeId = Array.isArray(id) ? id[0] : id;
const productId = Number(safeId);


  const { data, isLoading, error } = useGetProductByIdQuery(productId, { skip: !productId });

  if (isLoading) return <p className="p-4">Loading product...</p>;
  if (error) return <p className="p-4 text-red-500">Error loading product</p>;
  if (!data) return <p className="p-4">Product not found</p>;

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <button
        onClick={() => router.back()}
        className="mb-4 px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
      >
        Back
      </button>

      <div className="flex flex-col md:flex-row gap-4 border rounded shadow p-4">
        <img
          src={data.image}
          alt={data.title}
          className="w-full md:w-1/3 h-64 object-contain"
        />
        <div className="flex-1 flex flex-col gap-2">
          <h1 className="text-2xl font-bold">{data.title}</h1>
          <p className="text-gray-600">{data.description}</p>
          <p className="text-lg font-semibold mt-2">{data.price} $</p>
        </div>
      </div>
    </div>
  );
}
