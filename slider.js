// ПР №5_4. Swiper підключено через CDN в index.html
const promoSlider = document.querySelector('.container-promo.swiper');

if (promoSlider && typeof Swiper !== 'undefined') {
    new Swiper(promoSlider, {
        direction: 'horizontal',
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        speed: 700,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },
        navigation: {
            nextEl: promoSlider.querySelector('.swiper-button-next'),
            prevEl: promoSlider.querySelector('.swiper-button-prev')
        },
        pagination: {
            el: promoSlider.querySelector('.swiper-pagination'),
            clickable: true
        },
        grabCursor: true,
        keyboard: { enabled: true, onlyInViewport: true }
    });
}
