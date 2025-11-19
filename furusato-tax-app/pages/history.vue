<template>
  <div>
    <h2>閲覧履歴</h2>
    <div v-if="historyItems.length">
      <div v-for="item in historyItems" :key="item.id" class="item-card">
        <h3>{{ item.name }}</h3>
        <p>{{ item.description }}</p>
        <p>カテゴリー: {{ item.category }}</p>
        <p>寄付額: {{ item.price }}円</p>
      </div>
    </div>
    <p v-else>まだ閲覧履歴がありません。</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import items from '~/data/items.json'

const historyItems = ref([])

onMounted(() => {
  const historyIds = JSON.parse(localStorage.getItem('furusato_history') || '[]')
  if (historyIds.length > 0) {
    historyItems.value = items.filter(item => historyIds.includes(item.id))
  }
})
</script>

<style scoped>
.item-card {
  border: 1px solid #ccc;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 8px;
}
</style>
