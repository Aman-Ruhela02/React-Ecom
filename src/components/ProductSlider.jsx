
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/cartContext";

const ProductSlider = ({title,products=[]}) => {
 
const {addToCart} = useContext(CartContext)

async function handleAddToCart(item) {
   addToCart(item)
   alert("Product added to cart!")
}

  return (
    <section className="w-full px-5 py-10 md:px-10">

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 capitalize">
          {title}
        </h1>

        <p className="mt-2 text-gray-500">
          Add bestselling products to the weekly line up
        </p>
      </div>

      
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 5,
            },
          }}
          className="pb-12"
        >
          {products.map((item) => (
            <SwiperSlide key={item.id}>
              <Link to={`/products/${item.id}`}>
               <div className="group h-90% overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

                {/* Image */}
                <div className="flex h-48 items-center justify-center bg-gray-50 rounded-lg">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-110"
                  />
                </div>

                {/* Details */}
                <div className="mt-4">
                  <h2 className="truncate text-lg font-semibold text-gray-800">
                    {item.title}
                  </h2>

                  <p className="mt-2 text-sm text-yellow-500">
                    ⭐ {item.rating} / 5
                  </p>

                  <div className="mt-3 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900">
                      ${item.price}
                    </h3>

                    <button 
                    className="rounded-lg bg-black px-4 py-2 text-sm text-white transition hover:bg-gray-700"
                    onClick={(e)=>{
                       e.preventDefault();
                       e.stopPropagation();
                      handleAddToCart(item)}}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>

              </div>
              </Link>
             
            </SwiperSlide>
          ))}
        </Swiper>
      

    </section>
  );
};

export default ProductSlider;
