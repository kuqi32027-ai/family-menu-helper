<template>
  <section class="random-menu no-print">
    <div class="section-title">
      <h2>随机推荐</h2>
      <p>没想法时，让今天的菜单先动起来。</p>
    </div>

    <div class="random-actions">
      <button type="button" @click="pickOne">随机一道菜</button>
      <button type="button" @click="pickTwoAndSoup">随机两菜一汤</button>
      <button type="button" @click="pickThree">随机三道家常菜</button>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  dishes: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['replace-menu'])

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5)
}

function pickOne() {
  emit('replace-menu', shuffle(props.dishes).slice(0, 1))
}

function pickTwoAndSoup() {
  const soup = shuffle(props.dishes.filter((dish) => dish.category === '汤类')).slice(0, 1)
  const mains = shuffle(props.dishes.filter((dish) => dish.category !== '汤类')).slice(0, 2)
  emit('replace-menu', [...mains, ...soup])
}

function pickThree() {
  emit('replace-menu', shuffle(props.dishes).slice(0, 3))
}
</script>

<style scoped>
.random-menu {
  border: 1px solid #ffd596;
  border-radius: 8px;
  background: linear-gradient(135deg, #fff7e6 0%, #fffdf8 100%);
  padding: 16px;
}

.section-title h2 {
  margin: 0;
  color: #55330f;
  font-size: 20px;
}

.section-title p {
  margin: 6px 0 0;
  color: #83633d;
  line-height: 1.5;
}

.random-actions {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  margin-top: 14px;
}

button {
  min-height: 46px;
  border: 0;
  border-radius: 999px;
  background: #fb923c;
  color: #fff;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
}

button:nth-child(2) {
  background: #f97316;
}

button:nth-child(3) {
  background: #ea580c;
}

@media (min-width: 430px) {
  .random-actions {
    grid-template-columns: 1fr 1fr;
  }

  .random-actions button:last-child {
    grid-column: 1 / -1;
  }
}
</style>
