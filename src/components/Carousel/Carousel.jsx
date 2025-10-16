import React from "react";
import { Carousel } from "react-responsive-carousel";
import { img } from "./img/data";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import classes from "./Carousel.module.css";

function CarouselEffect() {
    return (
        <div className={classes.carousel_container}>
            <Carousel
                autoPlay={true}
                infiniteLoop={true}
                showIndicators={false}
                showThumbs={false}
                showStatus={false}
                showArrows={false}
                interval={3000}
                stopOnHover={false}
                transitionTime={500}
            >
                {img.map((imageItemLink, index) => {
                    return (
                        <div key={index} className={classes.slide}>
                            <img src={imageItemLink} alt={`carousel-${index}`} />
                        </div>
                    );
                })}
            </Carousel>
        </div>
    );
}

export default CarouselEffect;