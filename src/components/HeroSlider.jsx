import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Autoplay, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";

import slider from "../flowers web images/Pink Elegant New Arrival Perfume Facebook Ad.png";
import { FaLeaf } from "react-icons/fa6";
function HeroSlider() {
  return (
    <>
      <div className="hero">
        <div className="container">
          <Swiper
            loop={false}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={true}
            modules={[Pagination, Autoplay]}
            className="mySwiper"
          >
            <SwiperSlide>
              <div className="content">
                <h4>NEW FRAGRANCE CHAPTER</h4>
                <h3>
                  Every Fragrance,
                  <br /> A Memory{" "}
                </h3>
                <p>
                  Inspired by moments that linger warmth, closeness,
                  <br />
                  confidence, and love.
                </p>

                <button className="btn" onClick={() => document.getElementById('first-slider').scrollIntoView({ behavior: 'smooth' })}>
                  Shop Now
                </button>
              </div>
              <img src={slider} alt="slider hero 1" />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </>
  );
}

export default HeroSlider;
