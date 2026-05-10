<template>
  <figure class="photo-card" :class="{ loaded, errored }">
    <div class="frame">
      <img
        v-if="!errored"
        :src="src"
        :alt="alt"
        loading="lazy"
        decoding="async"
        @load="loaded = true"
        @error="errored = true"
      />
      <div v-else class="placeholder" aria-hidden="true">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="ph-grad" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stop-color="#cc0000" />
              <stop offset="100%" stop-color="#660000" />
            </linearGradient>
          </defs>
          <rect width="200" height="200" rx="20" fill="url(#ph-grad)" />
          <text
            x="100" y="108"
            text-anchor="middle"
            font-family="Bungee, sans-serif"
            font-size="22"
            fill="rgba(255,255,255,0.85)"
          >📷</text>
          <text
            x="100" y="138"
            text-anchor="middle"
            font-family="Fredoka, sans-serif"
            font-size="11"
            letter-spacing="2"
            fill="rgba(255,255,255,0.7)"
          >PHOTO COMING SOON</text>
        </svg>
      </div>
    </div>
    <figcaption>
      <div class="cap-title">{{ title }}</div>
      <div v-if="caption" class="cap-body">{{ caption }}</div>
    </figcaption>
  </figure>
</template>

<script>
export default {
  name: 'PhotoCard',
  props: {
    src: { type: String, required: true },
    alt: { type: String, default: '' },
    title: { type: String, required: true },
    caption: { type: String, default: '' }
  },
  data() {
    return { loaded: false, errored: false };
  }
};
</script>

<style scoped>
.photo-card {
  margin: 0;
  display: flex;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 18px;
  overflow: hidden;
  transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
}

.photo-card:hover {
  transform: translateY(-6px) rotate(-0.4deg);
  border-color: #cc0000;
  box-shadow: 0 18px 40px rgba(204, 0, 0, 0.3);
}

.frame {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: linear-gradient(135deg, #2a0000, #0a0000);
}

.frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transform: scale(1.04);
  transition: opacity 0.6s ease, transform 6s ease;
}

.photo-card.loaded .frame img {
  opacity: 1;
  transform: scale(1);
}

.placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.placeholder svg {
  width: 70%;
  height: 70%;
  filter: drop-shadow(0 6px 18px rgba(204, 0, 0, 0.4));
}

figcaption {
  padding: 14px 16px 16px;
}
.cap-title {
  font-family: 'Bungee', sans-serif;
  font-size: 14px;
  letter-spacing: 2px;
  color: #ff4d4d;
}
.cap-body {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.75);
  margin-top: 4px;
  line-height: 1.5;
}
</style>
