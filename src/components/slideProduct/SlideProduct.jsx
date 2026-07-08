import "./SlideProduct.css"
import Product from '../products/Product'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'

function SlideProduct(props) {
    return (
        <div>
            <div className="slideProduct">
                <div className="container">
                    <div className="slidProduct-content">
                        <h2>{props.title}</h2>
                        <p>{props.description}</p>
                    </div>
                </div>
            </div>
            <Swiper
                slidesPerView={3}
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper"
            >

                {props.products.map((product) => (
                    <SwiperSlide key={product.id} >
                        <Product
                            // description={product.description}
                            title={product.title}
                            images={product.images[0]}
                            price={product.price}
                            id={product.id}
                            rating={product.rating}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}

export default SlideProduct