<template>
  <header>
    <h1>ふるさと納税もっと楽しく</h1>
    <nav>
      <ul>
        <li><NuxtLink to="/">おすすめ</NuxtLink></li>
        <li><NuxtLink to="/search">検索</NuxtLink></li>
        <li><NuxtLink to="/history">履歴</NuxtLink></li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: #f0f0f0;
}
nav ul {
  display: flex;
  list-style: none;
  gap: 1rem;
}
</style>
