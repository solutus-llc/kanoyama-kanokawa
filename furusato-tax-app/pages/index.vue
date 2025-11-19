<template>
  <div>
    <h2>今日のあなたへのおすすめ3選</h2>
    <div v-if="recommendations.length">
      <div v-for="item in recommendations" :key="item.id" class="item-card">
        <h3>{{ item.name }}</h3>
        <p>{{ item.description }}</p>
        <p>カテゴリー: {{ item.category }}</p>
        <p>寄付額: {{ item.price }}円</p>
        <button @click="recordHistory(item.id)">これを見る</button>
      </div>
    </div>
    <p v-else>おすすめを読み込んでいます...</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import items from '~/data/items.json'

const recommendations = ref([])

onMounted(() => {
  // Fisher-Yates shuffle algorithm to randomize the items array
  const shuffled = [...items]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  recommendations.value = shuffled.slice(0, 3)
})

const recordHistory = (itemId) => {
  // For now, just log to console. This will be replaced with localStorage logic.
  console.log(`History recorded for item ID: ${itemId}`)
  let history = JSON.parse(localStorage.getItem('furusato_history') || '[]')
  if (!history.includes(itemId)) {
    history.push(itemId)
  }
  localStorage.setItem('furusato_history', JSON.stringify(history))
}
</script>

<style scoped>
.item-card {
  border: 1px solid #ccc;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 8px;
}
</style>
