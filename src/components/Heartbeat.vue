<template>
  <div class="ekg">
    <svg viewBox="0 0 800 120" preserveAspectRatio="none" aria-label="EKG line">
      <path
        class="ekg-line"
        d="M0,60 L120,60 L150,60 L165,30 L180,90 L200,40 L215,60 L320,60 L350,60 L365,30 L380,90 L400,40 L415,60 L520,60 L550,60 L565,30 L580,90 L600,40 L615,60 L800,60"
        fill="none"
        stroke="#ff4d4d"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </div>
</template>

<script>
export default { name: 'Heartbeat' };
</script>

<style scoped>
.ekg {
  width: 100%;
  height: 90px;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.06));
  border-top: 1px solid rgba(255, 77, 77, 0.25);
  border-bottom: 1px solid rgba(255, 77, 77, 0.25);
  overflow: hidden;
}

.ekg svg {
  width: 100%;
  height: 100%;
  display: block;
}

.ekg-line {
  filter: drop-shadow(0 0 6px #ff4d4d) drop-shadow(0 0 12px rgba(255, 77, 77, 0.6));
  stroke-dasharray: 2000;
  stroke-dashoffset: 2000;
  animation: trace 3s linear infinite;
}

@keyframes trace {
  0% { stroke-dashoffset: 2000; }
  60% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: -2000; }
}
</style>
