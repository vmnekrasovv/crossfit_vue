<script setup>
	
</script>

<template>
	
	<section class="location container-wide">
      <img
        class="location-map-image"
        src="/images/map.jpg"
        alt="Branches on the map"
        width="960" height="600" loading="lazy"
      />
      <div class="location-body">
        <h2
          class="location-title title-medium backdrop-title centered"
          data-title="Look"
        >
          Find us near you
        </h2>
        <div class="location-description">
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aspernatur, officia. Tenetur nihil doloremque laborum, molestiae numquam error voluptatum. Esse, labore exercitationem asperiores dolore quam culpa perferendis optio dignissimos odit vel!</p>
        </div>
        <a class="location-button button transparent" href="/">
          View more
        </a>
      </div>
    </section>

</template>

<style scoped lang="scss">
	
	.location {
	  display: grid;
	  grid-template-columns: repeat(2, 1fr);
	}

	.location-map-image {
	  height: 100%;
	  width: 100%;
	  max-width: 100%;
	  object-position: center;
	  object-fit: cover;
	}

	.location-body {
	  display: flex;
	  flex-direction: column;
	  justify-content: center;
	  align-items: center;
	  padding: 80px 15px;
	  text-align: center;
	}

	.location-title:not(:last-child) {
	  margin-bottom: 14px;
	}

	.location-description {
	  max-width: 490px;
	}

	.location-description:not(:last-child) {
	  margin-bottom: 37px;
	}

	/* media */

	@media (max-width: 1024px) {
	  .location {
	    display: flex;
	    flex-direction: column-reverse;
	  }
	}

	@media (max-width: 767px) {

	  .location-body {
	    padding-block: 40px;
	  }

	  .location-description:not(:last-child) {
	    margin-bottom: 20px;
	  }
	}

	@media (max-width: 576px) {
	  .location-map-image {
	    height: 50vh;
	  }
	}
</style>