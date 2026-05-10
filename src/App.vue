<template>
  <div id="app">
    <router-view />
  </div>
</template>

<style>
html, body {
  margin: 0;
  padding: 0;
  background: #1a0000;
  overflow-x: hidden;
}

#app {
  font-family: 'Fredoka', 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #ffffff;
  min-height: 100vh;
}

* {
  box-sizing: border-box;
}
</style>
