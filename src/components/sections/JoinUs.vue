<script setup>
	
</script>

<template>
	
	<section class="join-us">
      <div class="join-us-video-wrapper">
        <!-- <video
          class="join-us-video"
          src=""
          width="960" height="600"
          poster="/images/video-placeholder.jpg"
        ></video> -->
        <img
          class="join-us-video"
          src="/images/video-placeholder.jpg"
          width="960" height="600"
        >
        <button
          class="join-us-video-play-button"
          type="button"
        >
          Play
        </button>
      </div>
      <div class="join-us-body container">
        <h2 class="join-us-title">Join us</h2>
        <form class="join-us-form">
          <header class="join-us-form-header">
            <h3
              class="join-us-form-title backdrop-title centered title-big"
              data-title="Go!"
            >
              Start here
            </h3>
            <div class="join-us-form-subtitle section-description">
              fill the form below to start your journey
            </div>
          </header>
          <div class="join-us-form-body">
            <label class="visually-hidden" for="username">Name</label>
            <input
              class="join-us-form-input input"
              id="username"
              placeholder="Name"
              autocomplete="off"
            />
            <label class="visually-hidden" for="email">Email</label>
            <input
              class="join-us-form-input input"
              id="email"
              placeholder="Email"
              autocomplete="off"
              type="email"
            />
            <button
              class="join-us-form-button button transparent"
              type="submit"
            >
              Subscribe
            </button>
          </div>
        </form>
      </div>
    </section>

</template>

<style scoped lang="scss">
	
	.join-us {
	  background-color: var(--color-dark-alternate);
	}

	.join-us-video-wrapper {
	  position: relative;
	  display: flex;
	  justify-content: center;
	  align-items: center;
	  padding: 150px 30px;
	  background: url('/images/join-us-bg.jpg') center/cover no-repeat var(--color-dark-alternate);
	}

	.join-us-video {
	  width: 100%;
	  max-width: 960px;
	  height: auto;
	}

	.join-us-video-play-button {
	  position: absolute;
	  top: 50%;
	  left: 50%;
	  translate: -50% -50%;
	  display: inline-flex;
	  justify-content: center;
	  align-items: center;
	  column-gap: 4px;
	  width: 200px;
	  aspect-ratio: 1;
	  font-size: 25px;
	  font-weight: 700;
	  text-transform: uppercase;
	  color: #000;
	  background: rgba(255, 255, 255, .3);
	  border: 3px solid #000;
	  border-radius: 50%;  
	}

	.join-us-video-play-button::after {
	  display: none;
	  content: '';
	  width: 26px;
	  aspect-ratio: 1;
	  background: url('../images/dest/icons/arrow-top-right.svg') center/contain no-repeat;
	  transition-duration: var(--transition-duration);
	}

	.join-us-video-play-button:hover {
	  background: rgba(255, 255, 255, .5);
	  cursor: pointer;
	}

	.join-us-video-play-button:hover::after {
	  filter: invert(1);
	}

	.join-us-body {
	  padding-bottom: 150px;
	}

	.join-us-title {
	  position: relative;
	  margin-top: -0.4em;
	  font-size: clamp(64px, 9.37vw, 180px);
	  line-height: 1;
	  text-align: center;
	}

	.join-us-title::after {
	  content: '';
	  display: inline-block;
	  height: 0.7em;
	  aspect-ratio: 1;
	  margin-left: 0.14em;
	  background: url('../images/dest/icons/bold-arrow-down-right.svg') center/contain no-repeat;
	  scale: 1 -1;
	}

	.join-us-title:not(:last-child) {
	  margin-bottom: 130px;
	}

	.join-us-form-header {
	  display: flex;
	  flex-direction: column;
	  align-items: center;
	  row-gap: 7px;
	}

	.join-us-form-header:not(:last-child) {
	  margin-bottom: 52px;
	}

	.join-us-form-body {
	  display: flex;
	  justify-content: center;
	  column-gap: 20px;
	}

	.join-us-form-input {
	  max-width: 400px;
	}


	/* media */

	@media (max-width: 1024px) {
	  .join-us-body {
	    padding-bottom: 80px;
	  }

	  .join-us-title:not(:last-child) {
	    margin-bottom: 80px;
	  }
	}

	@media (max-width: 767px) {

	  .join-us-video-play-button {
	    width: 140px;
	  }

	  .join-us-title:not(:last-child) {
	    margin-bottom: 40px;
	  }

	  .join-us-form-body {
	    flex-direction: column;
	    align-items: center;
	    row-gap: 20px;
	  }
	}

</style>