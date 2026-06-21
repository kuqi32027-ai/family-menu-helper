<template>
  <article class="dish-card">
    <img class="dish-image" :src="dish.image" :alt="dish.name" loading="lazy" />
    <div class="dish-content">
      <div class="dish-heading">
        <div>
          <h3>{{ dish.name }}</h3>
          <p>{{ dish.desc }}</p>
        </div>
        <span class="category-pill">{{ dish.category }}</span>
      </div>

      <div class="tags">
        <span v-for="tag in dish.tags" :key="tag">{{ tag }}</span>
      </div>

      <dl class="meta-grid">
        <div>
          <dt>口味</dt>
          <dd>{{ dish.taste }}</dd>
        </div>
        <div>
          <dt>难度</dt>
          <dd>{{ dish.difficulty }}</dd>
        </div>
        <div>
          <dt>时间</dt>
          <dd>{{ dish.cookTime }}</dd>
        </div>
      </dl>

      <p class="ingredients">
        <strong>食材：</strong>{{ dish.ingredients.slice(0, 5).join('、') }}
        <span v-if="dish.ingredients.length > 5">等</span>
      </p>

      <button
        type="button"
        class="add-button no-print"
        :class="{ added: isAdded }"
        :disabled="isAdded"
        @click="$emit('add', dish)"
      >
        {{ isAdded ? '已加入' : '加入今日菜单' }}
      </button>
    </div>
  </article>
</template>

<script setup>
defineProps({
  dish: {
    type: Object,
    required: true
  },
  isAdded: {
    type: Boolean,
    default: false
  }
})

defineEmits(['add'])
</script>

<style scoped>
.dish-card {
  overflow: hidden;
  border: 1px solid #f7d9a8;
  border-radius: 8px;
  background: #fffdf8;
  box-shadow: 0 10px 26px rgba(146, 88, 24, 0.1);
}

.dish-image {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  background: #ffe8bf;
}

.dish-content {
  padding: 15px;
}

.dish-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

h3 {
  margin: 0;
  color: #4b2e11;
  font-size: 20px;
  line-height: 1.25;
}

p {
  margin: 8px 0 0;
  color: #75542e;
  line-height: 1.55;
}

.category-pill {
  flex: 0 0 auto;
  border-radius: 999px;
  background: #fff1cf;
  color: #9a5b00;
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 800;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.tags span {
  border-radius: 999px;
  background: #fef3c7;
  color: #854d0e;
  padding: 4px 9px;
  font-size: 12px;
  font-weight: 700;
}

.meta-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin: 14px 0 0;
}

.meta-grid div {
  border-radius: 8px;
  background: #fff7e6;
  padding: 9px 8px;
}

dt {
  color: #9a6a2f;
  font-size: 12px;
}

dd {
  margin: 3px 0 0;
  color: #4b2e11;
  font-size: 14px;
  font-weight: 800;
}

.ingredients {
  color: #6d4a1f;
  font-size: 14px;
}

.add-button {
  width: 100%;
  min-height: 46px;
  margin-top: 14px;
  border: 0;
  border-radius: 999px;
  background: #f97316;
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
}

.add-button.added {
  background: #d6c3a2;
  color: #6b5a43;
  cursor: default;
}
</style>
