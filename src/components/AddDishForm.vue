<template>
  <section class="add-dish">
    <button type="button" class="toggle-button" @click="expanded = !expanded">
      {{ expanded ? '收起添加菜品' : '添加自家菜' }}
    </button>

    <form v-if="expanded" class="dish-form" @submit.prevent="submitDish">
      <label>
        菜名
        <input v-model.trim="form.name" type="text" placeholder="例如：蒜香鸡腿" required />
      </label>

      <label>
        分类
        <select v-model="form.category" required>
          <option v-for="category in categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </label>

      <label>
        标签
        <input v-model.trim="form.tags" type="text" placeholder="用逗号分隔，例如：下饭, 快手" />
      </label>

      <div class="two-columns">
        <label>
          口味
          <input v-model.trim="form.taste" type="text" placeholder="咸香" required />
        </label>

        <label>
          难度
          <select v-model="form.difficulty" required>
            <option>简单</option>
            <option>中等</option>
            <option>偏难</option>
          </select>
        </label>
      </div>

      <label>
        烹饪时间
        <input v-model.trim="form.cookTime" type="text" placeholder="20 分钟" required />
      </label>

      <label>
        简介
        <textarea v-model.trim="form.desc" rows="3" placeholder="简单描述这道菜的特点" required />
      </label>

      <label>
        食材
        <textarea
          v-model.trim="form.ingredients"
          rows="4"
          placeholder="用逗号、顿号或换行分隔，例如：鸡腿、蒜、生抽"
          required
        />
      </label>

      <button type="submit" class="submit-button">保存到菜库</button>
      <p v-if="message" class="form-message">{{ message }}</p>
    </form>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'

const props = defineProps({
  categories: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['add-dish'])

const expanded = ref(false)
const message = ref('')

const form = reactive(createEmptyForm())

function createEmptyForm() {
  return {
    name: '',
    category: props.categories[0] || '荤菜',
    tags: '',
    taste: '',
    difficulty: '简单',
    cookTime: '',
    desc: '',
    ingredients: ''
  }
}

function submitDish() {
  const ingredients = splitText(form.ingredients)
  if (!ingredients.length) {
    message.value = '请至少填写一种食材。'
    return
  }

  emit('add-dish', {
    name: form.name,
    category: form.category,
    tags: splitText(form.tags),
    taste: form.taste,
    difficulty: form.difficulty,
    cookTime: form.cookTime,
    desc: form.desc,
    ingredients
  })

  Object.assign(form, createEmptyForm())
  message.value = '已保存到本地菜库。'
}

// 支持中文顿号、逗号和换行，方便手机输入。
function splitText(text) {
  return text
    .split(/[、,，\n]/)
    .map((item) => item.trim())
    .filter(Boolean)
}
</script>

<style scoped>
.add-dish {
  margin-bottom: 14px;
}

.toggle-button,
.submit-button {
  width: 100%;
  min-height: 46px;
  border: 0;
  border-radius: 999px;
  background: #f97316;
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
}

.dish-form {
  display: grid;
  gap: 12px;
  margin-top: 12px;
  border: 1px solid #f7d9a8;
  border-radius: 8px;
  background: #fffdf8;
  padding: 14px;
}

label {
  display: grid;
  gap: 7px;
  color: #6d4a1f;
  font-size: 14px;
  font-weight: 800;
}

input,
select,
textarea {
  width: 100%;
  border: 1px solid #efc984;
  border-radius: 8px;
  background: #fffaf0;
  color: #4b2e11;
  padding: 11px 12px;
  font-size: 15px;
  outline: none;
}

textarea {
  resize: vertical;
}

input:focus,
select:focus,
textarea:focus {
  border-color: #f97316;
  box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.14);
}

.two-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.submit-button {
  margin-top: 4px;
  background: #b45309;
}

.form-message {
  margin: 0;
  color: #15803d;
  font-size: 14px;
  font-weight: 800;
}
</style>
