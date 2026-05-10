<template>
  <div class="confetti-layer" aria-hidden="true">
    <span
      v-for="(piece, i) in pieces"
      :key="i"
      class="confetti-piece"
      :style="piece.style"
    ></span>
  </div>
</template>

<script>
const PALETTE = [
  '#CC0000', // NC State red
  '#ffffff',
  '#ffd166',
  '#06d6a0',
  '#118ab2',
  '#ef476f',
  '#ffb703'
];

export default {
  name: 'Confetti',
  props: {
    count: { type: Number, default: 90 }
  },
  data() {
    return { pieces: [] };
  },
  created() {
    const pieces = [];
    for (let i = 0; i < this.count; i++) {
      const left = Math.random() * 100;
      const delay = Math.random() * 6;
      const duration = 5 + Math.random() * 6;
      const size = 6 + Math.random() * 8;
      const color = PALETTE[i % PALETTE.length];
      const drift = (Math.random() * 2 - 1) * 30;
      const rotate = Math.random() * 360;
      const isCircle = Math.random() > 0.7;
      pieces.push({
        style: {
          left: left + 'vw',
          width: size + 'px',
          height: (isCircle ? size : size * 1.6) + 'px',
          background: color,
          borderRadius: isCircle ? '50%' : '2px',
          animationDelay: delay + 's',
          animationDuration: duration + 's',
          '--drift': drift + 'vw',
          '--rotate': rotate + 'deg'
        }
      });
    }
    this.pieces = pieces;
  }
};
</script>

<style scoped>
.confetti-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 1;
}

.confetti-piece {
  position: absolute;
  top: -20px;
  display: block;
  opacity: 0.85;
  transform-origin: center;
  animation-name: fall;
  animation-iteration-count: infinite;
  animation-timing-function: linear;
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.15);
}

@keyframes fall {
  0% {
    transform: translate3d(0, -10vh, 0) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  100% {
    transform: translate3d(var(--drift), 110vh, 0) rotate(var(--rotate));
    opacity: 0.9;
  }
}
</style>
