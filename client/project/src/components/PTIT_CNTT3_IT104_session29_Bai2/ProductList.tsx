import React, { useEffect } from 'react'
import { getAllProduct } from '../../api/productApi';
export default function ProductList() {
    useEffect(() => {
       getAllProduct(); 
    }, []);
  return (
    <div>
        <h2>Danh sách sản phẩm</h2>
    </div>
  )
}
