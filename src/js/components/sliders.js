const decorElement = document.querySelector('.main__swiperDecorWrap');
const nextButton = document.querySelector(".custom-next-button");
const sliderCard = document.querySelector(".slider-card");

export default function () {
    const mainSlider = document.querySelector('.main__slider');
    if(mainSlider) {
        const mySwiper = new Swiper(
            mainSlider, {
                direction: "horizontal",
                slidesPerView: 2,
                spaceBetween: 0,
                autoHeight: true,
                loop: true,
                autoplay: {
                    delay: 3800,
                    disableOnInteraction: false,
                },
                effect: 'fade',
                navigation: {
                    nextEl: ".swiper-button-next",
                },
                speed: 600,
                on: {
                    // init: function () {
                    //     setTimeout(() => {
                    //       decorElement.style.transform = 'translateX(-7%)';
                    //       sliderCard.style.opacity = 0;
                    //     }, 3700);
                    //   },
                    // slideChangeTransitionStart: function () {
                    //     setTimeout(() => {
                    //         decorElement.style.transform = 'translateX(-7%)';
                    //         sliderCard.style.opacity = 0;
                    //     }, 3790);
                    // },
                    // slideChangeTransitionEnd: function () {
                    //     decorElement.style.transform = 'translateX(58%)';
                    //     sliderCard.style.opacity = 1;
                    // },

                    // init: function () {
                    //     decorElement.style.transform = 'translateX(-7%)';
                    //     sliderCard.style.opacity = 0;
                    //   },
                    slideChangeTransitionStart: function () {
                        decorElement.style.transform = 'translateX(-7%)';
                        sliderCard.style.opacity = 0;
                    },
                    slideChangeTransitionEnd: function () {
                        decorElement.style.transform = 'translateX(58%)';
                        sliderCard.style.opacity = 1;
                    },
                },
            }
        );


        nextButton && nextButton.addEventListener(
            "click", function () {
                mySwiper.slideNext();
                decorElement.style.transform = 'translateX(-7%)';
                // setTimeout(() => {
                //     mySwiper.slideNext();
                //     decorElement.style.transform = 'translateX(58%)';
                // }, 200);
            }
        );
    }

    // PRODUCT SLIDER
    const productSlider = document.querySelector('.product-slider');
    const productPrevButton = document.querySelector(".product-prev-button");
    const productNextButton = document.querySelector(".product-next-button");

    if(productSlider) {
        const productSwiper = new Swiper(
            productSlider, {
                direction: "horizontal",
                slidesPerView: 1,
                spaceBetween: 0,
                autoHeight: true,
                loop: true,
                autoplay: {
                    delay: 3800,
                    disableOnInteraction: false,
                },
                effect: 'fade',
                fadeEffect: {
                    crossFade: true
                },
                navigation: {
                    nextEl: ".product-next-button",
                    prevEl: ".product-prev-button",

                },
                speed: 600,
                pagination: {
                    el: '.swiper-pagination-product',
                    clickable: true,
                },
                on: {
                    init: function () {
                        applyOpacity(this.activeIndex);
                    },
                    slideChange: function () {
                        applyOpacity(this.activeIndex);
                    }
                }
            }
        );

        productPrevButton && productPrevButton.addEventListener(
            "click", function () {
                productSwiper.slideNext();

            }
        );
        productNextButton && productNextButton.addEventListener(
            "click", function () {
                productSwiper.slidePrev();

            }
        );

        function applyOpacity(index)
        {
            const slides = document.querySelectorAll('.product-swiper-slide');
            slides.forEach(
                function (slide, i) {
                    slide.style.opacity = (i === index) ? 1 : 0;
                }
            );
        }
    }

    // COMPLEX SLIDER
    const complexSlider = document.querySelector('.complex-slider');
    const complexSliderNextButton = document.querySelector(".complex-slider-next-button");

    if(complexSlider) {
        const complexSwiper = new Swiper(
            complexSlider, {
                direction: "horizontal",
                // slidesPerView: 2,
                slidesPerView: 'auto',
                slidesPerGroup: 1,
                spaceBetween: 20,
                navigation: {
                    nextEl: ".complex-slider-next-button",
                },
                speed: 600,
            }
        );

        complexSliderNextButton && complexSliderNextButton.addEventListener(
            "click", function () {
                complexSwiper.slideNext();

            }
        );
    }

    // NEWS PAGE SLIDER
    const newsSlider = document.querySelector('.news__slider');
    if(newsSlider) {
        const mySwiper = new Swiper(
            newsSlider, {
                direction: "horizontal",
                slidesPerView: 2,
                spaceBetween: 0,
                autoHeight: true,
                loop: true,
                autoplay: {
                    delay: 3800,
                    disableOnInteraction: false,
                },
                effect: 'fade',
                navigation: {
                    nextEl: ".news-button-next",
                },
                speed: 600,
                on: {
                    slideChangeTransitionStart: function () {
                        decorElement.style.transform = 'translateX(-7%)';
                        sliderCard.style.opacity = 0;
                    },
                    slideChangeTransitionEnd: function () {
                        decorElement.style.transform = 'translateX(58%)';
                        sliderCard.style.opacity = 1;
                    },
                },
            }
        );


        nextButton && nextButton.addEventListener(
            "click", function () {
                mySwiper.slideNext();
                decorElement.style.transform = 'translateX(-7%)';
            }
        );
    }
}


