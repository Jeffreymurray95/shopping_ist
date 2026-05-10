<template>
  <svg
    class="dna"
    viewBox="0 0 200 320"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Animated DNA helix"
  >
    <defs>
      <linearGradient id="strandA" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="#ff4d4d" />
        <stop offset="100%" stop-color="#cc0000" />
      </linearGradient>
      <linearGradient id="strandB" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#ffd166" />
      </linearGradient>
    </defs>

    <g class="helix">
      <g v-for="rung in rungs" :key="'r' + rung.i" class="rung">
        <line
          :x1="rung.x1"
          :y1="rung.y"
          :x2="rung.x2"
          :y2="rung.y"
          stroke="rgba(255,255,255,0.35)"
          stroke-width="2"
        />
        <circle :cx="rung.x1" :cy="rung.y" r="6" fill="url(#strandA)" />
        <circle :cx="rung.x2" :cy="rung.y" r="6" fill="url(#strandB)" />
      </g>
    </g>
  </svg>
</template>

<script>
export default {
  name: 'DnaHelix',
  data() {
    return { rungs: [] };
  },
  created() {
    const rungs = [];
    const count = 14;
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const y = 20 + t * 280;
      const phase = t * Math.PI * 3;
      const offset = Math.sin(phase) * 60;
      rungs.push({
        i,
        y,
        x1: 100 + offset,
        x2: 100 - offset
      });
    }
    this.rungs = rungs;
  }
};
</script>

<style scoped>
.dna {
  width: 100%;
  height: 100%;
  max-height: 320px;
  filter: drop-shadow(0 0 18px rgba(255, 80, 80, 0.35));
}

.helix {
  transform-origin: 100px 160px;
  animation: spin 6s linear infinite;
}

.rung {
  animation: pulse 2.4s ease-in-out infinite;
}

.rung:nth-child(odd) { animation-delay: -0.6s; }
.rung:nth-child(3n) { animation-delay: -1.2s; }

@keyframes spin {
  from { transform: rotateY(0deg); }
  to { transform: rotateY(360deg); }
}

@keyframes pulse {
  0%, 100% { opacity: 0.9; }
  50% { opacity: 0.5; }
}
</style>
