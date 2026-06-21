<template>
  <section class="today-menu print-section">
    <div class="section-title">
      <div>
        <h2>今日菜单</h2>
        <p>{{ selectedDishes.length ? `已选 ${selectedDishes.length} 道菜` : '还没有选择菜品' }}</p>
      </div>
      <button
        v-if="selectedDishes.length"
        type="button"
        class="clear-button no-print"
        @click="$emit('clear')"
      >
        清空
      </button>
    </div>

    <ul v-if="selectedDishes.length" class="selected-list">
      <li v-for="dish in selectedDishes" :key="dish.id">
        <span>{{ dish.name }}</span>
        <button type="button" class="remove-button no-print" @click="$emit('remove', dish.id)">
          移除
        </button>
      </li>
    </ul>

    <p v-else class="empty-text">从菜品列表加入喜欢的菜，或使用随机推荐生成菜单。</p>
  </section>
</template>

<script setup>
defineProps({
  selectedDishes: {
    type: Array,
    required: true
  }
})

defineEmits(['remove', 'clear'])
</script>

<style scoped>
.today-menu {
  border: 2px solid #ffc766;
  border-radius: 8px;
  background: #fff8e8;
  padding: 16px;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

h2 {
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

.clear-button,
.remove-button {
  border: 0;
  border-radius: 999px;
  background: #fff;
  color: #b45309;
  font-weight: 800;
  cursor: pointer;
}

.clear-button {
  min-height: 38px;
  padding: 0 14px;
}

.selected-list {
  display: grid;
  gap: 10px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
}

.selected-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-radius: 8px;
  background: #fffdf8;
  padding: 11px 12px;
  color: #55330f;
  font-weight: 800;
}

.remove-button {
  flex: 0 0 auto;
  min-height: 34px;
  padding: 0 12px;
}
</style>
