"use client";

import { selectProductWithDelay, setSelectedProduct } from "@/redux/productSlice";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";

export default function ProductCard({ product }) {
    const dispatch = useDispatch();
    const router = useRouter();
    const handleClick = () => {
        dispatch(setSelectedProduct(product));
        router.push(`/products/${product.id}`);
    }
    return (
        <>
            <div
                onClick={handleClick}
                style={{
                    border: "1px solid #ccc",
                    padding: 10,
                    marginBottom: 10,
                    cursor: "pointer",
                }}
            >
                <h3>{product.title}</h3>
                <p>{product.title}</p>

            </div>
        </>
    )
}