<script setup>
	
</script>

<template>
	
	<section class="training-types container-wide">

      <h2 class="visually-hidden">Types of training</h2>
      <ul class="training-types-list">
        <li class="training-types-item">
          <img
            class="training-types-image"
            src="/images/training-types/1.svg"
            alt=""
            width="150" height="140" loading="lazy"
          />
          <h3 class="training-types-item-title">Maxpump</h3>
        </li>
        <li class="training-types-item">
          <img
            class="training-types-image"
            src="/images/training-types/2.svg"
            alt=""
            width="150" height="140" loading="lazy"
          />
          <h3 class="training-types-item-title">aron gym</h3>
        </li>
        <li class="training-types-item">
          <img
            class="training-types-image"
            src="/images/training-types/3.svg"
            alt=""
            width="150" height="140" loading="lazy"
          />
          <h3 class="training-types-item-title">fit & tone</h3>
        </li>
        <li class="training-types-item">
          <img
            class="training-types-image"
            src="/images/training-types/4.svg"
            alt=""
            width="150" height="140" loading="lazy"
          />
          <h3 class="training-types-item-title">forza</h3>
        </li>
        <li class="training-types-item">
          <img
            class="training-types-image"
            src="/images/training-types/5.svg"
            alt=""
            width="150" height="140" loading="lazy"
          />
          <h3 class="training-types-item-title">balance fitness</h3>
        </li>
        <li class="training-types-item">
          <img
            class="training-types-image"
            src="/images/training-types/6.svg"
            alt=""
            width="150" height="140" loading="lazy"
          />
          <h3 class="training-types-item-title">body sculpt</h3>
        </li>
      </ul>
    </section>

</template>

<style scoped lang="scss">
	
	.training-types {
	  position: relative;
	  padding-top: 70px;
	  padding-bottom: 120px;
	  background-color: var(--color-dark);
	}

	.training-types-list {
	  display: grid;
	  grid-template-columns: repeat(6, 1fr);
	  gap: 60px;
	}

	.training-types-item {
	  --trainingTypesItemBgIconSize: 80px;

	  display: flex;
	  flex-direction: column;
	  align-items: center;
	  row-gap: 32px;
	  padding-top: var(--trainingTypesItemBgIconSize);
	  // background: url('../images/dest/icons/transparent-wrrow-bottom-left.svg') 100% 0/var(--trainingTypesItemBgIconSize) no-repeat;
	}

	.training-types-item-title {
	  font-size: 16px;
	}

	/* media */

	@media (max-width: 1280px) {
	  .training-types-list {
	    grid-template-columns: repeat(3, 1fr);
	  }
	}

	@media (max-width: 767px) {

	  .training-types-list {
	    grid-template-columns: repeat(2, 1fr);
	    gap: 30px;
	  }

	  .training-types-item {
	    --trainingTypesItemBgIconSize: 50px;

	    row-gap: 10px;
	  }

	  .training-types-image {
	    max-width: 120px;
	  }
	}

	@media (max-width: 375px) {
	  .training-types-list {
	    grid-template-columns: repeat(1, 1fr);
	  }
	}

</style>