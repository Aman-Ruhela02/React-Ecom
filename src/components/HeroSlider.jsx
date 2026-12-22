import {Swiper,SwiperSlide} from "swiper/react";
import { Navigation, Pagination,Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


const HeroSlider = () => {
  return (
    <>
      <div className="container  justify-center mt-10">
        <Swiper
        modules={[Navigation,Pagination,Autoplay]}
        navigation
        pagination={{clickable:true}}
        autoplay={{delay:3000}}
        loop={true}
        className="w-screen sm:w-[80%] md:w-[70%] "
        >
       
        <SwiperSlide >
            <div className="relative">
            <img className="w-full h-full object-cover " src="/slider1.jpg" alt="Slide 1" />
           <div className="title absolute top-1/3 right-1 md:right-10  -translate-y-1/2 text-white">
           <h6 className="text-2xl  md:text-6xl font-serif ">Sale is Live</h6>
           <h6 className="text-white">Lorem ipsum dolor sit amet consectetur.</h6>  
          </div> 
            </div>
          
        </SwiperSlide>
       

        <SwiperSlide>
           <div className="relative">
            <img className="w-full h-full object-cover " src="/slider2.jpg" alt="Slide 1" />
           <div className="title absolute top-1/3 right-1 md:right-10  -translate-y-1/2 text-white">
           <h6 className="text-2xl  md:text-6xl font-serif ">Sale is Live</h6>
           <h6 className="text-white">Lorem ipsum dolor sit amet consectetur.</h6>  
          </div> 
            </div>
        </SwiperSlide>

        <SwiperSlide>
           <div className="relative">
            <img className="w-full h-full object-cover " src="/slider3.jpg" alt="Slide 1" />
           <div className="title absolute top-1/3 left-3 md:left-10  -translate-y-1/2 text-white">
           <h6 className="text-2xl  md:text-6xl font-serif ">Sale is Live</h6>
           <h6 className="text-white">Lorem ipsum dolor sit amet consectetur.</h6>  
          </div> 
            </div>
        </SwiperSlide>

        </Swiper>
      </div>
    </>
  );
};

export default HeroSlider;
