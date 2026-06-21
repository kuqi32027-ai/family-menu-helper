<template>
  <section class="ingredient-list print-section">
    <div class="section-title">
      <div>
        <h2>食材清单</h2>
        <p>{{ ingredients.length ? `共 ${ingredients.length} 种食材` : '选择菜品后自动生成' }}</p>
      </div>
    </div>

    <ul v-if="ingredients.length" class="ingredients">
      <li v-for="ingredient in ingredients" :key="ingredient">{{ ingredient }}</li>
    </ul>

    <p v-else class="empty-text">暂无食材，先添加几道菜吧。</p>

    <div class="actions no-print">
      <button type="button" @click="copyIngredients" :disabled="!ingredients.length">
        {{ copied ? '已复制' : '复制食材清单' }}
      </button>
      <button
        type="button"
        class="sheet-button"
        @click="$emit('generate-sheet')"
        :disabled="!ingredients.length"
      >
        生成今日清单
      </button>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  selectedDishes: {
    type: Array,
    required: true
  }
})

defineEmits(['generate-sheet'])

const copied = ref(false)

const ingredients = computed(() => {
  const seen = new Set()

  props.selectedDishes.forEach((dish) => {
    dish.ingredients.forEach((ingredient) => seen.add(ingredient))
  })

  return Array.from(seen)
})

async function copyIngredients() {
  if (!ingredients.value.length) return

  const text = ingredients.value.map((ingredient) => `- ${ingredient}`).join('\n')

  try {
    await navigator.clipboard.writeText(text)
    copied.value = true
    window.setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch (error) {
    copied.value = false
    window.alert('复制失败，请手动选择食材清单复制。')
  }
}
</script>

<style scoped>
.ingredient-list {
  border: 2px solid #f6b94b;
  border-radius: 8px;
  background: #fffaf0;
  padding: 16px;
}

.section-title h2 {
  margin: 0;
  color: #4b2e11;
  font-size: 20px;
}

.section-title p,
.empty-text {
  margin: 6px 0 0;
  color: #7a5a31;
  line-height: 1.55;
}

.ingredients {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
}

.ingredients li {
  border-radius: 8px;
  background: #fff;
  color: #55330f;
  padding: 10px 12px;
  font-weight: 800;
}

.actions {
  display: grid;
  gap: 10px;
  margin-top: 16px;
}

button {
  min-height: 46px;
  border: 0;
  border-radius: 999px;
  background: #f97316;
  color: #fff;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
}

.sheet-button {
  background: #b45309;
}

button:disabled {
  background: #d7c5a5;
  cursor: default;
}

@media (min-width: 430px) {
  .actions {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
