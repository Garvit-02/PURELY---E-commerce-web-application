// @ts-nocheck

import { useState } from 'react';
import axios from 'axios';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function AddProductPage() {
  const [product, setProduct] = useState({
    productName: '',
    price: '',
    description: '',
    imageUrl: '',
    categoryId: '6773f28a0f5832bdbc95ebbf',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/admin/product/add', product);
      setMessage('Product added successfully!');
      setProduct({
        productName: '',
        price: '',
        description: '',
        imageUrl: '',
        categoryId: '6773f28a0f5832bdbc95ebbf',
      });
    } catch (error) {
      console.error(error);
      setMessage('Failed to add product.');
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto mt-10">
      <Card>
        <CardContent className="space-y-4 p-6">
          <h2 className="text-2xl font-semibold text-center">Add New Product</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              name="productName"
              placeholder="Product Name"
              value={product.productName}
              onChange={handleChange}
              required
            />
            <Input
              name="price"
              placeholder="Price"
              value={product.price}
              onChange={handleChange}
              required
              type="number"
            />
            <Textarea
              name="description"
              placeholder="Description"
              value={product.description}
              onChange={handleChange}
              required
            />
            <Input
              name="imageUrl"
              placeholder="Image URL"
              value={product.imageUrl}
              onChange={handleChange}
              required
            />
            <Input
              name="categoryId"
              value={product.categoryId}
              onChange={handleChange}
              disabled
            />
            <Button type="submit" className="w-full">Add Product</Button>
          </form>
          {message && <p className="text-center mt-2 text-sm text-gray-600">{message}</p>}
        </CardContent>
      </Card>
    </div>
  );
}
