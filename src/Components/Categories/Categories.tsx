import React from "react";
import image1 from "../../assets/Images/Categories/categories (3).webp";
import image2 from "../../assets/Images/Categories/categories (2).webp";
import image3 from "../../assets/Images/Categories/categories (1).webp";
import image4 from "../../assets/Images/Categories/categories (4).webp";
import image5 from "../../assets/Images/Categories/categories (5).webp";
import image6 from "../../assets/Images/Categories/categories (6).webp";
import image7 from "../../assets/Images/Categories/categories (7).webp";
import image8 from "../../assets/Images/Categories/categories (8).webp";

const images = [image1, image2, image3, image4, image5, image6, image7, image8];

function Categories() {
  return (
   <div style={{width:'80%',margin:'auto',paddingTop:'2rem'}}>
     <div style={{display:'flex',height:'4rem',justifyContent:'space-around'}} className="">
      {images?.map((_, i) => {
        return <img src={images[i]} key={images[i]}/>;
      })}
    </div>
   </div>
  );
}

export default Categories;
