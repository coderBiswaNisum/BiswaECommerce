import React from "react";

function ProductCard(props: any) {
  return (
    <div style={{maxWidth: '200px',textAlign:'center'}}>
      <center><img src={props.product.image} alt="" style={{height:'140px'}} /></center>
     <h2> {props.product.title.slice(0,20)+'...'}
      <br /></h2>
      <p>{`From ${props.product.price}`}</p>
    </div>
  );
}

export default ProductCard;
