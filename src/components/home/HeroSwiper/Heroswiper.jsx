

import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/autoplay';
// import image1 from './public'
// import image2 from './public'
// import image3 from './public'
// import image4 from './public'
// import image5 from './public'

const Heroswiper = () => {
  return (
    <>
    {/* <Swiper className='h-[400px] w-full mt-3'
    modules={[Navigation, Pagination, Autoplay]} 
    navigation pagination={{clickable: true}}  
    autoplay={{delay: 2500, pauseOnMouseEnter:true}} loop={true} slidesPerView={1.4} centeredSlides={true} spaceBetween={15}>
        <SwiperSlide>
            <img  className='h-full w-full rounded-[5px]' src={image1.png} alt="" /></SwiperSlide>
        <SwiperSlide>
        <img  className='w-full h-full rounded-[5px]' src={image2.jpeg} alt="" /></SwiperSlide>
        <SwiperSlide><img className='w-full h-full rounded-[5px]' src={image3.jpeg} alt="" /></SwiperSlide>
        <SwiperSlide><img className='w-full h-full rounded-[5px]' src={image4.jpeg} alt="" /></SwiperSlide>
        <SwiperSlide><img className='w-full h-full rounded-[5px]' src={image5.jpeg} alt="" /></SwiperSlide>
    </Swiper> */}

     <Swiper
      className='h-[400px] w-full mt-3'
      modules={[Navigation, Pagination, Autoplay]}
      navigation //left and right clicks
      pagination={{ clickable: true }}//click dots working
      autoplay={{ delay: 2500, pauseOnMouseEnter: true }}//move
      loop={true}
      slidesPerView={1.4}
      centeredSlides={true}
      spaceBetween={15}
    >
      <SwiperSlide>
        <img src="/image1.png" className="h-full w-full rounded-[5px]" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/image2.jpeg" className="h-full w-full rounded-[5px]" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/image3.jpeg" className="h-full w-full rounded-[5px]" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/image4.jpeg" className="h-full w-full rounded-[5px]" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/image5.jpeg" className="h-full w-full rounded-[5px]" />
      </SwiperSlide>
    </Swiper>
    </>
  )
}



export default Heroswiper