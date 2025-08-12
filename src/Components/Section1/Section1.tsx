import React, { use, useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";

function Section1() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error(`Error found: ${response.status}`);
        }
        const data: any = await response.json();
        if (isMounted) {
          setProducts(data);
          console.log("Extracted Data:", data);
          console.log("TypeOf Data:", typeof data);
          setError(null);
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err.message || "Something went wrong.");
          setProducts([]);
        }
        console.log(err.message || "Something went wrong.");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
     <h2 style={{fontSize:'30px',fontWeight:'bold',margin:'2rem 1rem 1rem 2rem',color:'#505050ff'}}>Most Popular Products</h2>
    <div style={{display:'flex', justifyContent:'space-around',alignItems:'center'}}>
      {products.map((prod:any,i:number) => {
        return i<6 && <ProductCard product={prod} key={prod.id}/>;
      })}
    </div>
    </>
  );
}

export default Section1;
