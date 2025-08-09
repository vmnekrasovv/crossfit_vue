<script setup>
  
</script>

<template>
  
  <section class="motivation">
    <h2 class="visually-hidden">Motivation</h2>
    <ul class="motivation-list">
      <li class="motivation-item">
        <div class="motivation-card container">
          <div class="motivation-card-body">
            <h3
              class="motivation-card-title backdrop-title title-medium"
              data-title="Strong"
            >
              Be you, just stronger!<br/>
              Power is in you
            </h3>
            <div class="motivation-card-description">
              <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laboriosam, quasi, esse ipsam culpa expedita error delectus necessitatibus a aliquid voluptas cumque quisquam accusamus harum eum consequatur, nulla illum labore commodi.</p>
            </div>
            <a class="motivation-card-button button transparent" href="/">
              View more
            </a>
          </div>
          <img
            class="motivation-card-image"
            src="/images/motivation/1.jpg"
            alt="A man pulling himself up on a horizontal bar"
            width="518" height="760" loading="lazy"
          />
        </div>
      </li>
      <li class="motivation-item">
        <div class="motivation-card container">
          <div class="motivation-card-body">
            <h3
              class="motivation-card-title backdrop-title title-medium"
              data-title="Start"
            >
              Today is the best<br/>
              day to start!
            </h3>
            <div class="motivation-card-description">
              <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt, iure nam, corrupti qui dolorum praesentium magni explicabo provident doloremque sunt tenetur neque sequi quia incidunt cum reprehenderit, corporis, ipsam ut!</p>
            </div>
            <a class="motivation-card-button button transparent" href="/">
              View more
            </a>
          </div>
          <img
            class="motivation-card-image"
            src="/images/motivation/2.jpg"
            alt="Man with dumbbells"
            width="518" height="760" loading="lazy"
          />
        </div>
      </li>
    </ul>
  </section>

</template>

<style scoped lang="scss">
  
.motivation-item:nth-child(even) {
  background-color: var(--color-dark-alternate);
}

.motivation-item:nth-child(even) .motivation-card {
  flex-direction: row-reverse;
}

.motivation-card {
  display: flex;
  justify-content: start;
  align-items: center;
  column-gap: clamp(30px, 10.42vw, 200px);
}

.motivation-card-image {
  margin-block: -60px;
  object-fit: cover;
}

.motivation-card-body {
  padding-left: 35px;
}

.motivation-card-title:not(:last-child) {
  margin-bottom: 14px;
}

.motivation-card-description {
  max-width: 400px;
}

.motivation-card-description:not(:last-child) {
  margin-bottom: 37px;
}


/* media */

@media (max-width: 1919px) {
  .motivation-card-image {
    margin-block: -20px;
  }
}

@media (max-width: 1024px) {

  .motivation-card {
    padding-block: 50px;
  }

  .motivation-card-image {
    max-width: 30%;
    height: auto;
    margin-block: 0;
  }
}

@media (max-width: 767px) {

  .motivation-card,
  .motivation-item:nth-child(even) .motivation-card {
    flex-direction: column-reverse;
  }

  .motivation-card {
    row-gap: 30px;
    padding-block: 30px;
  }

  .motivation-card-image {
    max-width: 90%;
    width: 90%;
  }

  .motivation-card-body {
    width: 90%;
    padding-left: 0;
  }

  .motivation-card-description {
    padding-left: 0;
  }

  .motivation-card-description:not(:last-child) {
    margin-bottom: 20px;
  }
}

</style>