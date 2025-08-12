import React, { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";

function Section2() {
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error(`Fetching error found ${response.status}`);
        }
        const data: any = await response.json();
        if (isMounted) {
          setProduct(data);
          setError(null);
          console.log("Here is the data", { data });
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err.message);
        }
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
      <h2
        style={{
          fontSize: "30px",
          fontWeight: "bold",
          margin: "2rem 1rem 1rem 2rem",
          color:'#505050ff'
        }}
      >
        Electronics
      </h2>
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        {product.map((prod: any,i:number) => {
          return (i>7&&i<14) && <ProductCard product={prod} key={prod.product_id} />;
        })}
      </div>
    </>
  );
}

export default Section2;
