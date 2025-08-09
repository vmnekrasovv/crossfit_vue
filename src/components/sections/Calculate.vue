<script setup>
	
</script>

<template>
	
	<section class="calculate">
      <div class="calculate-inner container">
        <div class="calculate-body">
          <h2
            class="calculate-title title-medium backdrop-title"
            data-title="BMI"
          >
            Input your BMI
          </h2>
          <div class="calculate-description">
            <p>Lorem ipsum, dolor, sit amet consectetur adipisicing elit. Impedit voluptatum placeat, nesciunt debitis ab tempore dolorem officia dignissimos recusandae rem. Reiciendis blanditiis at fugiat ipsa sint atque in rerum qui?</p>
          </div>
          <form class="calculate-form" id="calculateForm">
            <div class="calculate-form-body">
              <input
                class="calculate-input input"
                id="height"
                name="height"
                type="number"
                placeholder="Height / cm"
              />
              <input
                class="calculate-input input"
                id="weight"
                name="weight"
                type="number"
                placeholder="Weight / kg"
              />
              <input
                class="calculate-input input"
                id="age"
                name="age"
                type="number"
                placeholder="Age"
              />

              <div class="select input" id="select1">
                <div class="select__backdrop" data-type="backdrop"></div>
                <div class="select__input" data-type="input">
                  <span class="select__value" data-type="value" data-placeholder="Gender">Gender</span>
                  <i data-type="arrow">></i>
                </div>
                <div class="select__dropdown">
                  <ul class="select__list">
                    <li class="select__item" data-type="item">Male</li>
                    <li class="select__item" data-type="item">Female</li>
                  </ul>
                </div>
              </div>

              <div class="select input" id="select2">
                <div class="select__backdrop" data-type="backdrop"></div>
                <div class="select__input" data-type="input">
                  <span class="select__value" data-type="value" data-placeholder="Activity">Activity</span>
                  <i data-type="arrow">></i>
                </div>
                <div class="select__dropdown">
                  <ul class="select__list">
                    <li class="select__item" data-type="item">1</li>
                    <li class="select__item" data-type="item">2</li>
                  </ul>
                </div>
              </div>

               <button
                class="calculate-button button transparent"
                type="submit">
                Calculate
              </button>

              <!-- <input
                class="calculate-button button transparent"
                type="submit"
                value="Calculate"
              /> -->

            </div>
           
          </form>
        </div>
        <div class="calculate-table-wrapper">
          <table class="calculate-table">
            <thead>
              <tr>
                <th>BMI</th>
                <th>Weight status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Below 18.5</td>
                <td>Underweight</td>
              </tr>
              <tr>
                <td>18.5 - 24.9</td>
                <td>Healthy</td>
              </tr>
              <tr>
                <td>25.0 - 29.9</td>
                <td>Overweight</td>
              </tr>
              <tr>
                <td>30.0 - and Above</td>
                <td>Obese</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2"><b>BMR</b>  Metabolic Rate / <b>BMI</b>  Body Mass Index</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>

</template>

<style scoped lang="scss">

	.calculate {
	  padding-block: 146px;
	  background-color: var(--color-dark-alternate);
	}

	.calculate-inner {
	  display: flex;
	  align-items: center;
	  column-gap: 36px;
	}

	.calculate-body {
	  flex-grow: 1;
	  max-width: 627px;
	}

	.calculate-title:not(:last-child) {
	  margin-bottom: 16px;
	}

	.calculate-description {
	  max-width: 800px;
	}

	.calculate-description:not(:last-child) {
	  margin-bottom: 30px;
	}

	.calculate-form-body {
	  display: grid;
	  grid-template-columns: repeat(2, 1fr);
	  gap: 18px 30px;
	}

	.calculate-form-body:not(:last-child) {
	  margin-bottom: 26px;
	}

	.calculate-input.wide {
	  grid-column: -1 / 1;
	}

	.calculate-table-wrapper {
	  position: relative;
	  display: flex;
	  justify-content: center;
	  align-items: center;
	  width: 100%;
	  max-width: 550px;
	}

	.calculate-table-wrapper::before {
	  content: '';
	  position: absolute;
	  top: 50%;
	  left: 50%;
	  translate: -50% -50%;
	  width: 100%;
	  aspect-ratio: 1;
	  background-color: var(--color-dark);
	  border-radius: 50%;
	}

	.calculate-table {
	  position: relative;
	  border-collapse: collapse;
	}

	.calculate-table :is(td, th) {
	  padding-right: 30px;
	}

	.calculate-table :is(td, th):not(:first-child) {
	  padding-left: 30px;
	}

	.calculate-table :is(td, th):not(:last-child) {
	  border-right: 1px solid var(--color-light-gray);
	}

	.calculate-table tbody td {
	  border-top: 1px solid var(--color-light-gray);
	}

	.calculate-table tbody tr:last-child td:first-child {
	  position: relative;
	}

	.calculate-table tbody tr:last-child td:first-child::after {
	  content: '';
	  position: absolute;
	  bottom: 0;
	  right: 0;
	  width: 70%;
	  height: 1px;
	  background-color: var(--color-light-gray);
	}

	.calculate-table th {
	  padding-block: 20px;
	  text-align: left;
	  text-transform: uppercase;
	  color: var(--color-light);
	}

	.calculate-table td {
	  padding-block: 14px;
	}

	.calculate-table tfoot {
	  color: var(--color-light);
	}

	.calculate-table tfoot td {
	  padding-top: 33px;
	  padding-bottom: 0;
	}


	/* media */


	@media (max-width: 1024px) {

	  .calculate {
	    padding-block: 100px;
	  }

	  .calculate-inner {
	    flex-direction: column;
	    row-gap: 30px;
	  }

	  .calculate-body {
	    width: 90%;
	    max-width: 90%;
	    margin-bottom: 50px;
	  }

	  .calculate-button {
	    width: 100%;
	  }

	  .calculate-table-wrapper::before {
	    display: none;
	  }

	  .calculate-table-wrapper {
	    max-width: 90%;
	  }

	  .calculate-table {
	    width: 100%;
	  }

	  .calculate-table :is(td, th) {
	    padding-block: 10px;
	  }

	  .calculate-table tfoot td {
	    padding-top: 10px;
	  }
	}

	@media (max-width: 767px) {

	  .calculate {
	    padding-block: 60px;
	  }
	}


	@media (max-width: 576px) {
	  .calculate-form-body {
	    grid-template-columns: 1fr;
	  }
	}
</style>