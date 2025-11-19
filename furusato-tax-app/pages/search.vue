<template>
  <div>
    <h2>返礼品を検索</h2>
    <input type="text" v-model="searchQuery" placeholder="キーワードを入力してください" class="search-input">
    <div v-if="searchResults.length" class="results-container">
      <div v-for="item in searchResults" :key="item.id" class="item-card">
        <h3>{{ item.name }}</h3>
        <p>{{ item.description }}</p>
        <p>カテゴリー: {{ item.category }}</p>
        <p>寄付額: {{ item.price }}円</p>
      </div>
    </div>
    <p v-else-if="searchQuery">検索結果が見つかりませんでした。</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import items from '~/data/items.json'

const searchQuery = ref('')

const searchResults = computed(() => {
  if (!searchQuery.value) {
    return []
  }
  return items.filter(item => {
    const query = searchQuery.value.toLowerCase()
    return (
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    )
  })
})
</script>

<style scoped>
.search-input {
  width: 100%;
  padding: 0.5rem;
  font-size: 1rem;
  margin-bottom: 1rem;
}
.results-container {
  margin-top: 1rem;
}
.item-card {
  border: 1px solid #ccc;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 8px;
}
</style>
