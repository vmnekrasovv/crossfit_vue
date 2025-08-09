<script setup>

import { ref, onMounted, onUnmounted, watch } from 'vue'
import Burger from '@/components/ui/Burger.vue'

const isMenuOpen = ref(false)

const windowWidth = ref(window.innerWidth)

const setWindowWidth = () => {
  windowWidth.value = window.innerWidth
}

const toggleMenu = (state) => {
  isMenuOpen.value = state
  document.body.classList.toggle('lock', state)
}

const handleResize = () => {
  if (windowWidth.value > 769) {
    isMenuOpen.value = false
    document.body.classList.remove('lock')
  }
}

onMounted(() => {
  window.addEventListener('resize', setWindowWidth)
  window.addEventListener('load', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', setWindowWidth)
  window.removeEventListener('load', handleResize)
})

watch(windowWidth, (newWidth, oldWidth) => {
  if ((newWidth <= 768 && oldWidth > 768) || (newWidth > 768 && oldWidth <= 768)) {
    handleResize()
  }
})

let id = 0

const headerMenu = ref([
  {id: id++, name: 'Home', link: '/'},
  {id: id++, name: 'Pages', link: '/pages'},
  {id: id++, name: 'Portfolio', link: '/portfolio'},
  {id: id++, name: 'Blog', link: '/blog'},
  {id: id++, name: 'Shop', link: '/shop'}
])


</script>

<template>
  
  <header class="header">
    <a class="header-logo" href="/">Crossfit</a>
    <nav class="header-menu" :class="{'active': isMenuOpen}">
      <ul class="header-menu-list">
        <li class="header-menu-item" v-for="headerMenuItem in headerMenu" :key="headerMenuItem.id">
          <router-link 
            :to="headerMenuItem.link" 
            class="header-menu-link"
          >
            {{ headerMenuItem.name }}
          </router-link>
        </li>
      </ul>
    </nav>

    <Burger
        :is-active="isMenuOpen"
        @toggle="toggleMenu"
      />
  </header>

</template>

<style scoped lang="scss">
  
  .header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  column-gap: 20px;
  min-height: var(--header-height);
  padding-inline: 32px;
  background-color: var(--color-dark-alternate);
}

.header-logo {
  text-decoration: none;
  font-size: 30px;
  text-transform: uppercase;
  font-weight: 900;
  flex-shrink: 0;

  &:hover {
    color: var(--color-highlight);
  }
}

.header-menu-list {
  display: flex;
  flex-wrap: wrap;
  column-gap: 50px;
}

.header-menu-link {
  display: inline-flex;
  align-items: center;
  column-gap: 7px;
  height: var(--header-height);
  text-decoration: none;
  text-transform: uppercase;
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 1.2px;

  &:hover {
    color: var(--color-highlight);
  }
}

.header-menu-link::after,
.router-link-active::after {
  content: "";
  width: 5px;
  aspect-ratio: 1;
  background-color: transparent;
  border-radius: 50%;
}

.header-menu-link.is-current::after,
.router-link-active::after {
  background-color: var(--color-highlight);
}

.header-actions {
  display: flex;
  column-gap: 40px;
}

.header-book-button {
  cursor: pointer;
}

.header-burger-button {
  display: none;
  flex-direction: column;
  justify-content: center;
  row-gap: 4px;
  width: 40px;
  position: relative;
  z-index: 999;
  aspect-ratio: 1;
  padding-left: 8px;
  color: var(--color-light);
  background-color: transparent;
  border: var(--border);
  border-radius: 50%;
  cursor: pointer;
}

.header-burger-button:hover {
  color: var(--color-highlight);
  border-color: currentColor;
}

.header-burger-button-line {
  width: 6px;
  height: 1px;
  background-color: currentColor;
  box-shadow: 16px 0 0 currentColor;
}


/* media */

@media (max-width: 1024px) {

  .header {
    flex-wrap: wrap;
    row-gap: 10px;
    padding-top: 20px;
  }

  .header {
    padding-inline: 15px;
  }

  .header-burger-button {
    display: inline-flex;
  }
}

@media (max-width: 767px) {

  .header {
    padding-top: 10px;
  }

  .header-menu {
    position: absolute;
    top: -110vh;
    left: 0;
    width: 100vw;
    height: 100vh;
  }

  .header-menu.active {
    top: 0;
    z-index: 1;
  }

  .header-menu-list {
    width: 100%;
    height: 100%;
    padding: 5vh 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 40px;
    background: var(--color-dark-alternate);
  }

  .header-menu-link {
    font-size: 25px;
    height: 60px;
  }
}

</style>