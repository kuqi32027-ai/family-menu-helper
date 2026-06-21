<template>
  <section class="category-tabs no-print" aria-label="菜品分类">
    <button
      v-for="category in categories"
      :key="category"
      type="button"
      class="category-tab"
      :class="{ active: category === activeCategory }"
      @click="$emit('change', category)"
    >
      {{ category }}
    </button>
  </section>
</template>

<script setup>
defineProps({
  categories: {
    type: Array,
    required: true
  },
  activeCategory: {
    type: String,
    required: true
  }
})

defineEmits(['change'])
</script>

<style scoped>
.category-tabs {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding: 4px 2px 8px;
  scrollbar-width: none;
}

.category-tabs::-webkit-scrollbar {
  display: none;
}

.category-tab {
  flex: 0 0 auto;
  border: 1px solid #ffd49a;
  background: #fffaf0;
  color: #7a4a12;
  min-height: 42px;
  padding: 0 16px;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

.category-tab.active {
  border-color: #f59e0b;
  background: #f97316;
  color: #fff;
  box-shadow: 0 8px 18px rgba(249, 115, 22, 0.22);
}
</style>
