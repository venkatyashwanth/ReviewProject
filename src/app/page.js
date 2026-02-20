"use client";
import { useDispatch, useSelector } from 'react-redux';
import './page.module.css';
import { useEffect } from 'react';
import { fetchProducts } from '@/redux/productSlice';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const dispatch = useDispatch();
  const {loading,products,error} =  useSelector((state) => state.productData);

  useEffect(()=>{
    if(products.length === 0){
      dispatch(fetchProducts())
    }
  },[dispatch, products.length])

  if(loading) return <p>loading...</p>
  if(error) return <p>{error}</p>
  return (
    <>
      <div className="app-body">
        <h1>Products</h1>
        {products.map((product) => (
          <ProductCard key={product.id} product={product}/>
        ))}
      </div>
    </>
  );
}
