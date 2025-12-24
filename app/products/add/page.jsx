'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAddProductMutation } from '../../../store/productApi';

export default function AddProductPage() {
  const router = useRouter();
  const [addProduct, { isLoading }] = useAddProductMutation();

  const [form, setForm] = useState({
    title: '',
    price: '',
    description: '',
    image: '',
    category:'',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.price || !form.description || !form.image || !form.category) {
      setError('All fields are required');
      return;
    }

    try {
      await addProduct({
        title: form.title,
        price: Number(form.price),
        description: form.description,
        image: form.image,
        category: form.category,
      }).unwrap();

      router.push('/products');
    } catch (err) {
      setError('Failed to add product');
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <button
        onClick={() => router.back()}
        className="mb-4 px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
      >
        Back
      </button>
      <h1 className="text-2xl font-bold mb-4 text-center">
        Add New Product
      </h1>

      {error && (
        <p className="mb-3 text-red-500 text-center">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          name="title"
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="image"
          type="text"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="category"
          type="text"
          placeholder="category"
          value={form.category}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? 'Adding...' : 'Add Product'}
        </button>
      </form>
    </div>
  );
}
