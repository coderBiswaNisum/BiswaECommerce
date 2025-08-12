import React, { useEffect, useState } from "react";
import banner1 from "../../assets/Images/Banner/banner1.png";
import banner2 from "../../assets/Images/Banner/banner2.png";
import banner3 from "../../assets/Images/Banner/banner3.png";
import banner4 from "../../assets/Images/Banner/banner4.png";
import "./Slider.css";

function Slider() {
  const bannerImages = [banner1, banner2, banner3, banner4];
  const [bannerImage, setBannerImage] = useState(0);
  let interval:any;

  useEffect(() => {
     interval = setInterval(() => {
      setBannerImage((prev) =>
        prev >= bannerImages.length - 1 ? 0 : prev + 1
      );
    }, 4000);
    return () => clearInterval(interval);
  }, [bannerImages.length]);

  const increaseCount = () =>{
     setBannerImage((prev) =>
        prev >= bannerImages.length - 1 ? 0 : prev + 1
      );
      clearInterval(interval)
  }

   const decreaseCount = () =>{
     setBannerImage((prev) =>
        prev >= bannerImages.length - 1 ? 0 : prev + 1
      );
      clearInterval(interval)
  }
  return (

    <div style={{position:'relative',marginTop:'2rem'}}>
       <button style={{rotate:'180deg'}} onClick={increaseCount}>⮞</button>
      <button style={{right:'0',float:'right'}} onClick={decreaseCount}>⮞</button>
      <img src={bannerImages[bannerImage]} alt="Banner Image" style={{width:'100%'}}/>
     </div>
  );
}

export default Slider;
