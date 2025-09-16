import React, { useEffect, useState } from 'react'
import type { Product } from '../../types/product';

export default function ProductList() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
       fetch("http://localhost:8000/product")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })
      .then((data: Product[]) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
    }, []);

  if (loading) return <p>Loading...</p>;
  return (
    <div>ProductList</div>
  )
}
