import { createContext, useEffect, useState } from "react";

export const ProductContext=createContext();
export const ProductProvider=({children})=>{
    const url="https://fakestoreapi.com/products";
    const [products,setProduct]=useState([]);
    useEffect(()=>{
        const getProduct=async()=>{
            const res=await fetch(url);
            const pro=await res.json();
            setProduct(pro)
        }
        getProduct();
    },[])
    return (
        <ProductContext.Provider value={{products}}>
            {children}
        </ProductContext.Provider>
    );
}