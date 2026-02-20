"use client";
import { clearSelectedProduct, fetchProducts, selectProductWithDelay, setSelectedProduct } from "@/redux/productSlice";
import { useParams } from "next/navigation"
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ProductDetailsPage() {
    const { id } = useParams();
    const dispatch = useDispatch();

    const { products, selectedProduct, loading } = useSelector((state) => state.productData);

    // Ensure products exist (refresh safe)
    useEffect(() => {
        if(products.length === 0){
            dispatch(fetchProducts());
        }
    },[dispatch,products.length])

    useEffect(() => {
        if(!selectedProduct && products.length > 0){
            const product = products.find((item) => item.id === Number(id))
            if(product){
                dispatch(setSelectedProduct(product));
            }
        }
    },[dispatch,id,products,selectedProduct])

    // Cleanup on unmount 
    useEffect(() => {
        return() => {
            dispatch(clearSelectedProduct())
        }
    },[dispatch])

    if(loading || !selectedProduct){
        return <p>Loading Product... </p>
    }

    return (
        <div style={{padding: "20px"}}>
            <h1>{selectedProduct.title}</h1>
        </div>
    )
}