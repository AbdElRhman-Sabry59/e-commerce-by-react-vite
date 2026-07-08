import banner1 from "../../img/banner_Hero1.jpg";
import banner2 from "../../img/banner_Hero2.jpg";
import banner3 from "../../img/banner_Hero3.jpg";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "./Hero.css";

const banners = [
    {
        image: banner1,
        title: "Microsoft Xbox",
        title2: "360 Controller",
        desc: "Windows XP / 10 / 7 / 8 / PS3 / TV Box",
    },
    {
        image: banner2,
        title: "Wireless",
        title2: "Gaming Headset",
        desc: "Premium Sound Experience",
    },
    {
        image: banner3,
        title: "Smart",
        title2: "Bluetooth Speaker",
        desc: "Crystal Clear Audio",
    },
];

function Hero() {
    return (
        <section className="hero">
            <div className="container">
                <Swiper
                    slidesPerView={1}
                    loop={true}
                    autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                    }}
                    pagination={{ clickable: true }}
                    navigation
                    modules={[Navigation, Pagination, Autoplay]}
                    className="heroSwiper"
                >
                    {banners.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="hero-section">
                                <div className="hero-content">
                                    <span className="sub-title">
                                        INTRODUCING THE NEW
                                    </span>

                                    <h1>
                                        {item.title}
                                        <br />
                                        {item.title2}
                                    </h1>

                                    <p>
                                        {item.desc}
                                    </p>

                                    <button>
                                        Shop Now →
                                    </button>
                                </div>

                                <div className="hero-img">
                                    <img src={item.image} alt={item.title} />
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}

export default Hero;