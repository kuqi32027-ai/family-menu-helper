<template>
  <main class="app-shell">
    <section class="hero no-print">
      <p class="eyebrow">家庭日常做饭</p>
      <h1>家庭点菜小工具</h1>
      <p class="welcome">今天不知道吃什么？选几个菜，自动生成买菜清单。</p>
    </section>

    <RandomMenu class="no-print" :dishes="allDishes" @replace-menu="replaceMenu" />

    <section class="menu-summary">
      <TodayMenu
        :selected-dishes="selectedDishes"
        @remove="removeDish"
        @clear="clearMenu"
      />

      <IngredientList
        :selected-dishes="selectedDishes"
        @generate-sheet="generateShoppingSheet"
      />
    </section>

    <section v-if="showShoppingSheet" class="shopping-sheet" id="shopping-sheet">
      <div class="sheet-header">
        <p>家庭今日清单</p>
        <h2>今日菜单和买菜清单</h2>
        <span>{{ todayText }}</span>
      </div>

      <div class="sheet-block">
        <h3>今日菜单</h3>
        <ol v-if="selectedDishes.length">
          <li v-for="dish in selectedDishes" :key="dish.id">{{ dish.name }}</li>
        </ol>
        <p v-else>还没有选择菜品。</p>
      </div>

      <div class="sheet-block">
        <h3>所需食材</h3>
        <ul v-if="mergedIngredients.length">
          <li v-for="ingredient in mergedIngredients" :key="ingredient">{{ ingredient }}</li>
        </ul>
        <p v-else>暂无食材。</p>
      </div>

      <button type="button" class="sheet-close no-print" @click="showShoppingSheet = false">
        收起清单
      </button>
    </section>

    <section class="dish-section no-print">
      <div class="section-heading">
        <h2>家常菜库</h2>
        <p>按分类找菜，也可以手动添加自家常做的菜。</p>
      </div>

      <AddDishForm :categories="dishCategories" @add-dish="addCustomDish" />

      <CategoryTabs
        :categories="categories"
        :active-category="activeCategory"
        @change="activeCategory = $event"
      />

      <div class="dish-list">
        <DishCard
          v-for="dish in filteredDishes"
          :key="dish.id"
          :dish="dish"
          :is-added="isDishAdded(dish.id)"
          @add="addDish"
        />
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import AddDishForm from './components/AddDishForm.vue'
import CategoryTabs from './components/CategoryTabs.vue'
import DishCard from './components/DishCard.vue'
import IngredientList from './components/IngredientList.vue'
import RandomMenu from './components/RandomMenu.vue'
import TodayMenu from './components/TodayMenu.vue'
import { categories, dishes } from './data/dishes'

const STORAGE_KEY = 'family-menu-custom-dishes'

const activeCategory = ref('全部')
const selectedDishes = ref([])
const customDishes = ref([])
const showShoppingSheet = ref(false)

const dishCategories = computed(() => categories.filter((category) => category !== '全部'))
const allDishes = computed(() => [...dishes, ...customDishes.value])

const filteredDishes = computed(() => {
  if (activeCategory.value === '全部') return allDishes.value
  return allDishes.value.filter((dish) => dish.category === activeCategory.value)
})

const mergedIngredients = computed(() => {
  const seen = new Set()

  selectedDishes.value.forEach((dish) => {
    dish.ingredients.forEach((ingredient) => seen.add(ingredient))
  })

  return Array.from(seen)
})

const todayText = computed(() => {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  }).format(new Date())
})

onMounted(() => {
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (!saved) return

  try {
    const parsed = JSON.parse(saved)
    if (Array.isArray(parsed)) {
      customDishes.value = parsed
    }
  } catch (error) {
    window.localStorage.removeItem(STORAGE_KEY)
  }
})

watch(
  customDishes,
  (value) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true }
)

function isDishAdded(id) {
  return selectedDishes.value.some((dish) => dish.id === id)
}

function addDish(dish) {
  if (isDishAdded(dish.id)) return
  selectedDishes.value = [...selectedDishes.value, dish]
}

function removeDish(id) {
  selectedDishes.value = selectedDishes.value.filter((dish) => dish.id !== id)
}

function clearMenu() {
  selectedDishes.value = []
  showShoppingSheet.value = false
}

function replaceMenu(menu) {
  selectedDishes.value = menu
  showShoppingSheet.value = false
}

function addCustomDish(dish) {
  const newDish = {
    ...dish,
    id: `custom-${Date.now()}`,
    image: createPlaceholderImage(dish.name)
  }

  customDishes.value = [newDish, ...customDishes.value]
  activeCategory.value = dish.category
}

function generateShoppingSheet() {
  showShoppingSheet.value = true
}

function createPlaceholderImage(name) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
      <rect width="800" height="450" fill="#fff1c7" />
      <circle cx="140" cy="120" r="86" fill="#ffd27a" />
      <circle cx="680" cy="340" r="122" fill="#f7b267" />
      <rect x="188" y="120" width="424" height="210" rx="36" fill="#fffaf0" />
      <text x="400" y="235" text-anchor="middle" dominant-baseline="middle"
        font-family="Microsoft YaHei, PingFang SC, sans-serif" font-size="52"
        font-weight="700" fill="#5b3412">${name}</text>
    </svg>
  `

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}
</script>

<style>
* {
  box-sizing: border-box;
}

html {
  background: #fff3d7;
}

body {
  margin: 0;
  min-width: 320px;
  background:
    radial-gradient(circle at top left, rgba(255, 196, 87, 0.34), transparent 270px),
    linear-gradient(180deg, #fff5dc 0%, #fffaf0 42%, #fff3d7 100%);
  color: #4b2e11;
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    "PingFang SC",
    "Microsoft YaHei",
    sans-serif;
}

button,
input,
textarea,
select {
  font: inherit;
}

button {
  -webkit-tap-highlight-color: transparent;
}

.app-shell {
  width: min(100%, 480px);
  margin: 0 auto;
  padding: 18px 14px 28px;
}

.hero {
  padding: 18px 4px 12px;
}

.eyebrow {
  margin: 0 0 8px;
  color: #b45309;
  font-size: 13px;
  font-weight: 800;
}

.hero h1 {
  margin: 0;
  color: #3d270f;
  font-size: 32px;
  line-height: 1.15;
}

.welcome {
  margin: 10px 0 0;
  color: #75542e;
  font-size: 16px;
  line-height: 1.6;
}

.menu-summary {
  display: grid;
  gap: 14px;
  margin-top: 14px;
}

.shopping-sheet {
  margin-top: 14px;
  border: 2px solid #f59e0b;
  border-radius: 8px;
  background: #fffdf8;
  padding: 18px;
  box-shadow: 0 12px 28px rgba(146, 88, 24, 0.12);
}

.sheet-header {
  border-bottom: 1px solid #f5cf88;
  padding-bottom: 12px;
}

.sheet-header p {
  margin: 0 0 6px;
  color: #b45309;
  font-size: 13px;
  font-weight: 800;
}

.sheet-header h2 {
  margin: 0;
  color: #3d270f;
  font-size: 24px;
}

.sheet-header span {
  display: block;
  margin-top: 8px;
  color: #795528;
}

.sheet-block {
  margin-top: 16px;
}

.sheet-block h3 {
  margin: 0 0 10px;
  color: #4b2e11;
  font-size: 18px;
}

.sheet-block ol,
.sheet-block ul {
  display: grid;
  gap: 8px;
  margin: 0;
  padding-left: 22px;
  color: #55330f;
  line-height: 1.5;
}

.sheet-close {
  width: 100%;
  min-height: 44px;
  margin-top: 18px;
  border: 0;
  border-radius: 999px;
  background: #f97316;
  color: #fff;
  font-weight: 800;
  cursor: pointer;
}

.dish-section {
  margin-top: 24px;
}

.section-heading {
  margin-bottom: 12px;
  padding: 0 2px;
}

.section-heading h2 {
  margin: 0;
  color: #3d270f;
  font-size: 22px;
}

.section-heading p {
  margin: 6px 0 0;
  color: #80603a;
  line-height: 1.5;
}

.dish-list {
  display: grid;
  gap: 14px;
  margin-top: 10px;
}

@media (min-width: 760px) {
  .app-shell {
    padding-top: 28px;
  }
}

@media print {
  @page {
    margin: 16mm;
  }

  html,
  body {
    background: #fff;
  }

  body {
    color: #111;
    font-family: "Microsoft YaHei", SimSun, sans-serif;
  }

  .app-shell {
    width: 100%;
    max-width: none;
    margin: 0;
    padding: 0;
  }

  .no-print,
  .dish-section,
  .menu-summary,
  button {
    display: none !important;
  }

  .shopping-sheet {
    display: block !important;
    border: 0;
    margin: 0;
    padding: 0;
    box-shadow: none;
  }
}
</style>
