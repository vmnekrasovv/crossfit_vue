<script setup>

	import { ref, onMounted, onUnmounted, nextTick } from 'vue'; // Добавлен nextTick
	import { Swiper, SwiperSlide } from 'swiper/vue';
	import { Navigation, Autoplay } from 'swiper/modules';
	import 'swiper/css';
	import 'swiper/css/navigation';
	import 'swiper/css/autoplay';

	import { familySlidesData } from '@/data/family_slides'
	const familySlides = ref(familySlidesData)

	const modules = [Navigation, Autoplay];
	const swiperInstance = ref(null);

	// Настройки адаптивности
	const breakpoints = {
	  1400: { slidesPerView: 4 },
	  1280: { slidesPerView: 3 },
	  768: { 
	    slidesPerView: 2,
	  },
	  320: { 
	    slidesPerView: 1,
	  }
	};

	// Сохраняем инстанс свайпера
	const onSwiper = (swiper) => {
	  swiperInstance.value = swiper;
	  updateArrowHeight();
	};

	// Обновление высоты стрелок
	const updateArrowHeight = () => {
	  nextTick(() => {
	    if (!swiperInstance.value) return;
	    
	    const slides = swiperInstance.value.slides;
	    if (slides.length > 0) {
	      const slideHeight = slides[0].offsetHeight;
	      const arrows = document.querySelectorAll('.swiper-button-prev, .swiper-button-next');
	      arrows.forEach(arrow => {
	        arrow.style.height = `${slideHeight}px`;
	      });
	    }
	  });
	};

	// Обработчик ресайза
	const handleResize = () => {
	  setTimeout(updateArrowHeight, 200);
	};

	onMounted(() => {
	  window.addEventListener('resize', handleResize);
	});

	onUnmounted(() => {
	  window.removeEventListener('resize', handleResize);
	});

</script>

<template>
	
	<section class="family">
      <header class="family-header container">
        <h2
          class="family-title title-big backdrop-title centered"
          data-title="Part"
        >
          Be a part of our fit family
        </h2>
        <div class="family-description section-description">
          <p>Training helps you think and feel better. join us!</p>
        </div>
      </header>
      <div class="family-body container-wide">
        <!-- <img
          class="family-image"
          src="/images/family/5.jpg"
          alt="Training people"
        />  -->
        <!-- width="414" height="479" loading="lazy" -->

        <swiper 
		  :modules="modules"
	      :speed="700"
	      :slides-per-view="4"
	      :space-between="10"
	      :autoplay="{ delay: 4000 }"
	      :navigation="{
	        nextEl: '.swiper-button-next',
	        prevEl: '.swiper-button-prev',
	      }"
	      :breakpoints="breakpoints"
	      @swiper="onSwiper"
		>
        	<swiper-slide v-for="slide in familySlides" :key="slide.id">
        		<img :src="slide.src" class="family-image">
        	</swiper-slide>

        	<div class="swiper-button-prev"></div>
     		<div class="swiper-button-next"></div>
        </swiper>

      </div>
    </section>

</template>

<style scoped lang="scss">
	
	.family {
	  background-color: var(--color-dark-alternate);
	}

	.family-header {
	  display: flex;
	  flex-direction: column;
	  align-items: center;
	  row-gap: 7px;
	  padding-top: 132px;
	  padding-bottom: 62px;
	  text-align: center;
	}

	.swiper {
		height: 400px;
	}

	.family-image {
		height: 100%;
		object-fit: cover;
	}

	.swiper-button-prev,
	.swiper-button-next {
		top: 0;
		color: #fff;
		opacity: .7;
		transition: .3s;

		@media (max-width: 768px) {
			display: none;
		}
	}

	.swiper-button-prev:hover,
	.swiper-button-next:hover {
		opacity: 1;
	}

/* media */

	@media (max-width: 767px) {

	  .family-header {
	    padding-top: 80px;
	    padding-bottom: 50px;
	  }

	  .family-body {
	    column-gap: 12px;
	  }
	  
	}


/* old style width slick-slider */

	// .family-body {
	//   display: flex;
	//   justify-content: center;
	//   column-gap: 26px;
	//  /* scroll-snap-type: x mandatory;
	//   overflow-x: scroll;*/
	//   height: 400px;
	// }

	// .family-image {
	//   height: 100%;
	//   object-fit: cover;
	//   /*scroll-snap-align: start;*/
	// }

	// /* slick-slider */

	// .family {

	//   .slick-track {
	//     height: 100%;
	//   }

	//   .slick-arrow {
	//     width: 10%;
	//     height: 100%;
	//     position: absolute;
	//     top: 0;
	//     cursor: pointer;
	//     z-index: 1;
	//   }

	//   .swiper-button-prev {
	//     left: 0;
	//   }

	//   .swiper-button-next {
	//     right: 0;
	//   }

	//   .swiper-button-prev:after,
	//   .swiper-button-next:after {
	//     content: '';
	//     display: block;
	//     width: 30px;
	//     height: 30px;
	//     position: absolute;
	//     top: calc(50% - 15px);
	//     border-left: 3px solid rgba(255,255,255,.7);
	//     border-top: 3px solid rgba(255,255,255,.7);

	//     &:hover {
	//       border-left: 3px solid rgba(255,255,255,1);
	//       border-top: 3px solid rgba(255,255,255,1);
	//     }
	//   }

	//   .swiper-button-prev:after {
	//     left: 30%;
	//     transform: rotate(-45deg);

	//     @media screen and (max-width: 768px) {
	//       left: 40%;
	//     }
	//   }

	//   .swiper-button-next:after {
	//     right: 30%;
	//     transform: rotate(135deg);

	//     @media screen and (max-width: 768px) {
	//       right: 40%;
	//     }
	//   }

	//   .slick-slide {
	//     padding: 0 5px;
	//     cursor: pointer;

	//     @media screen and (max-width: 576px) {
	//       padding: 0 15px;
	//     }
	//   }
	// } // family

</style>