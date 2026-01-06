
"use client";

import Image from "next/image";
import { useState } from "react";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute.jsx"


import Slider from "react-slick";
// import { baseUrl } from "./config";

import img1 from "../../assets/61GoUmCw1PL._AC_SX679_-removebg-preview.png"
import img2 from "../../assets/61K-51V+wsL._AC_SX679_-removebg-preview.png"
import img3 from "../../assets/61rjMSPiDvL._AC_SY879_-removebg-preview 1.png"
import img4 from "../../assets/81jorIOyDhL._AC_SX679_-removebg-preview.png"
import productPic from "../../assets/young-adult-man-wearing-hoodie-beanie 1.png"
import img6 from "../../assets/360_F_649571437_eo442p0EwFcdkUOoeocbdi7VKl4VWqRP-removebg-preview.png"
import img7 from "../../assets/410555708_236d2355-ef94-45ae-b51b-8d4cfb1cdbf5-removebg-preview 1.png"
import img8 from "../../assets/410555708_236d2355-ef94-45ae-b51b-8d4cfb1cdbf5-removebg-preview 1.png"
import Footer from "../_components/Footer/page.jsx";

export default function ProductDetails() {
  const [qty, setQty] = useState(1);

  const similarImageArray = [
    { id: 1, src: img1 },
    { id: 2, src: img2 },
    { id: 3, src: img3 },
    { id: 4, src: img4 }
  ]
  const productImageArray = [
    { id: 1, src: productPic },
    { id: 2, src: img6 },
    { id: 3, src: img7 },
    { id: 4, src: img8 }

  ]



  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,

    customPaging: (i) => (
      <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center">
        <Image
          src={productImageArray[i].src}
          alt="thumbnail"
          width={50}
          height={50}
          className="object-contain"
        />
      </div>
    ),

    dotsClass: "slick-dots slick-thumb flex gap-3 justify-center mt-4",
  };




  return (

    <ProtectedRoute>


      <div className="max-w-7xl mx-auto px-4 py-8">

        <div className="text-sm text-gray-500 mb-6">Home &gt; Our Category &gt; Product Details</div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">


          <div className="slider-container">
            <Slider {...sliderSettings}>
              {productImageArray.map((item) => (
                <div key={item.id}>
                  <div className="bg-gray-100 rounded-2xl p-6 flex justify-center">
                    <Image
                      src={item.src}
                      alt="product image"
                      width={450}
                      height={550}
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </Slider>
          </div>

          <div>
            <span className="inline-block px-3 py-1 text-xs rounded-full bg-orange-100 text-orange-600 mb-3">T‑Shirt</span>

            <h1 className="text-2xl font-semibold mb-2">
              J.VER Man Shirts Solid Long Sleeve Stretch Wrinkle‑Free With Blue
            </h1>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl font-semibold">$300.00</span>
              <span className="line-through text-gray-400">$350.00</span>
            </div>

            <p className="text-gray-500 text-sm mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy.
            </p>


            <div className="space-y-4">
              <select className="w-full border rounded-xl px-4 py-3">
                <option>Type: Cotton</option>
              </select>

              <select className="w-full border rounded-xl px-4 py-3">
                <option>Size: 2XL</option>
              </select>
            </div>


            <div className="mt-6">
              <p className="font-medium mb-3">Colors</p>
              <div className="flex gap-3">
                {["bg-red-500", "bg-blue-500", "bg-gray-400", "bg-yellow-600", "bg-black"].map((c) => (
                  <span key={c} className={`w-6 h-6 rounded-full ${c}`} />
                ))}
              </div>
            </div>


            <div className="flex items-center gap-6 mt-8">
              <div className="flex items-center border rounded-xl">
                <button className="px-4 py-2" onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
                <span className="px-4">{qty}</span>
                <button className="px-4 py-2" onClick={() => setQty(qty + 1)}>+</button>
              </div>
              <span className="font-semibold">$300.00</span>
            </div>

            <button className="mt-6 w-full bg-[#C4A29A] text-white py-4 rounded-xl">
              Add To Cart
            </button>
          </div>
        </div>


        <div className="mt-20">
          <h2 className="font-semibold mb-6">Rating & Reviews</h2>
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="text-center">
              <p className="text-5xl font-bold">4.5</p>
              <span className="text-gray-400">/5</span>
            </div>

            <div className="flex-1 space-y-2">
              {[67, 15, 6, 3, 9].map((p, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span>{5 - i}</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded">
                    <div className="h-2 bg-[#C4A29A] rounded" style={{ width: `${p}%` }} />
                  </div>
                  <span>{p}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>




        <div className="mt-20">
          <h2 className="font-semibold mb-6">Similar Items</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {similarImageArray.map((item) => (
              <div key={item.id} className="border rounded-2xl p-4">


                <div className="bg-gray-100 h-40 rounded-xl mb-3 flex items-center justify-center">
                  <Image
                    src={item.src}
                    alt="similar product"
                    width={120}
                    height={160}
                    className="object-contain"
                  />
                </div>

                <p className="text-sm">J.VER Women’s Dress Shirts</p>
                <p className="font-semibold mt-1">AED 900</p>
              </div>
            ))}
          </div>
        </div>



      </div>



<Footer/>

    </ProtectedRoute>





  );
}
