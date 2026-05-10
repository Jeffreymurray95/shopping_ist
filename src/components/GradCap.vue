<template>
  <svg
    class="grad-cap"
    viewBox="0 0 200 140"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Graduation cap"
  >
    <!-- Tassel -->
    <g class="tassel">
      <line x1="160" y1="40" x2="160" y2="78" stroke="#ffd166" stroke-width="3" stroke-linecap="round" />
      <circle cx="160" cy="42" r="4" fill="#ffd166" />
      <path d="M155 78 q5 14 10 0" stroke="#ffd166" stroke-width="3" fill="none" stroke-linecap="round" />
      <line x1="158" y1="80" x2="156" y2="92" stroke="#ffd166" stroke-width="2" stroke-linecap="round" />
      <line x1="160" y1="80" x2="160" y2="94" stroke="#ffd166" stroke-width="2" stroke-linecap="round" />
      <line x1="162" y1="80" x2="164" y2="92" stroke="#ffd166" stroke-width="2" stroke-linecap="round" />
    </g>

    <!-- Cap base (mortarboard underside) -->
    <ellipse cx="100" cy="78" rx="42" ry="14" fill="#1a1a1a" />
    <rect x="58" y="70" width="84" height="14" rx="4" fill="#2c2c2c" />

    <!-- Mortarboard top -->
    <g class="board">
      <polygon
        points="100,28 180,60 100,92 20,60"
        fill="#0d0d0d"
        stroke="#CC0000"
        stroke-width="2"
      />
      <polygon
        points="100,32 172,60 100,88 28,60"
        fill="#1a1a1a"
      />
      <circle cx="100" cy="60" r="4" fill="#ffd166" />
    </g>
  </svg>
</template>

<script>
export default { name: 'GradCap' };
</script>

<style scoped>
.grad-cap {
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.4));
}

.tassel {
  transform-origin: 160px 40px;
  animation: swing 3s ease-in-out infinite;
}

.board {
  transform-origin: 100px 60px;
  animation: bob 4s ease-in-out infinite;
}

@keyframes swing {
  0%, 100% { transform: rotate(-8deg); }
  50% { transform: rotate(12deg); }
}

@keyframes bob {
  0%, 100% { transform: translateY(0) rotate(-1deg); }
  50% { transform: translateY(-4px) rotate(2deg); }
}
</style>
