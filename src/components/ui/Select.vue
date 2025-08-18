<script setup>

import { ref, onMounted, onBeforeUnmount, watch } from 'vue'

const props = defineProps({
  options: {
    type: Array,
    default: () => []
  },
  id: String,
  placeholder: String
})

const isOpen = ref(false)
const selectedValue = ref('')
const selectElement = ref(null)


// Инициализация значения
const initializeSelectedValue = () => {
  const selectedItem = props.options.find(item => item.selected)
  selectedValue.value = selectedItem ? selectedItem.text : props.placeholder || ''
}

onMounted(initializeSelectedValue)
watch(() => props.options, initializeSelectedValue, { deep: true })

// Обработчик кликов
const handleClick = (event) => {

  const type = event.target.dataset.type

  if (type === 'input' || type === 'value' || type === 'arrow') toggleSelect()
  else if (type === 'item') selectItem(event.target)
  else if (selectElement.value.contains(event.target)) toggleSelect()

}

// Переключение селекта
const toggleSelect = () => {
  if (isOpen.value) closeSelect()
  else openSelect()
}

// Выбор элемента
const selectItem = (target) => {

  if (!target.classList.contains('selected')) {
    selectedValue.value = target.textContent
    closeSelect()
  }
}

// Открытие селекта
const openSelect = () => {
  isOpen.value = true
}

// Закрытие селекта
const closeSelect = () => {
  isOpen.value = false
}

// Обработчик клика вне селекта
const clickOutsideHandler = (event) => {
  if (selectElement.value && !selectElement.value.contains(event.target)) closeSelect();
}

// Установка обработчиков событий
onMounted(() => {
  window.addEventListener('click', clickOutsideHandler)
})

onBeforeUnmount(() => {
  window.removeEventListener('click', clickOutsideHandler)
})
</script>

<template>
  <div 
    class="select" 
    :class="{ open: isOpen }"
    :id="id"
    ref="selectElement"
    @click="handleClick"
  >
    
    <div 
      class="select__input" 
      data-type="input">
      <span 
        class="select__value" 
        data-type="value">
        {{ selectedValue }}</span>
      <i 
        data-type="arrow"
        :class="{ 'arrow-up': isOpen }">></i>
    </div> <!-- /select__input -->
    
    <div 
      class="select__dropdown"
      v-show="isOpen"
    >
      <ul class="select__list">
        <li 
          v-for="(item, index) in options" 
          :key="index"
          class="select__item"
          :class="{selected: selectedValue === item.text}"
           data-type="item">
          {{ item.text }}
        </li>
      </ul>
    </div> <!-- /dropdown -->
  </div> <!-- /select -->
</template>

<style scoped lang="scss">
.select {

  width: 100%;
  height: var(--input-height);
  padding-inline: 25px;
  color: var(--color-light);
  background-color: transparent;
  border: var(--border);
  border-radius: var(--border-radius);


  position: relative;
  z-index: 1;

  &.open {
    z-index: 2;
    
    .select__dropdown { 
      display: block; 
    }
  }

  &__input {
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: var(--border-radius);
    cursor: pointer;
    color: #ddd;
    text-shadow: 1px 1px #111;

    i { 
      font-style: normal;
      font-family: monospace;
      font-size: 24px;
      font-weight: bold;
      transform: rotate(90deg);
      transition: .33s;
    
      &.arrow-up {
        transform: rotate(-90deg);
      }
    }
  }

  &__dropdown {
    width: calc(100% + 4px);
    display: none;
    position: absolute;
    border: var(--border);
    border-color: #2d4458;
    border-radius: 10px;
    top: 56px;
    left: -2px;
    right: 0;
    max-height: 200px;
    overflow-y: auto; 
    background: #23313e;
    z-index: 999;
  }

  &__list {
    padding: 0;
    margin: 0;
    list-style: none;
  }

  &__item {
      padding: 1rem;
      color: #fff;
      text-shadow: 1px 1px #111;
      border-bottom: 1px solid #2d4458;

      &.selected {
        background-color: #2d4458;
        
        &:hover {
          background-color: #2d4458; 
          cursor: default;
        }
      }

      &:hover {
        background-color: #283c4e;
        cursor: pointer;
        transition: .15s background-color ease-in;
      }

      &:last-child {
        border-bottom: none;
      }
  }
}
</style>