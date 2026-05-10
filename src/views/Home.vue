<template>
  <div class="home">
    <Confetti :count="confettiCount" />

    <div class="bg-glow" aria-hidden="true">
      <div class="blob blob-a"></div>
      <div class="blob blob-b"></div>
      <div class="blob blob-c"></div>
    </div>

    <section class="hero">
      <div class="wolf-tag">
        <span class="paw">🐾</span>
        <span>NC STATE WOLFPACK</span>
        <span class="paw">🐾</span>
      </div>

      <div class="hero-grid">
        <div class="hero-text">
          <p class="kicker">Congratulations,</p>
          <h1 class="name">
            <span
              class="char"
              v-for="(c, i) in 'AVERY'"
              :key="'n1' + i"
              :style="{ animationDelay: i * 0.06 + 's' }"
            >{{ c }}</span>
            <span class="space">&nbsp;</span>
            <span
              class="char"
              v-for="(c, i) in 'MURRAY'"
              :key="'n2' + i"
              :style="{ animationDelay: (i + 5) * 0.06 + 's' }"
            >{{ c }}</span>
          </h1>
          <p class="degree">
            <span class="bme-badge">BME</span>
            Bachelor of Biomedical Engineering
          </p>
          <p class="year">CLASS OF <span class="big-year">2026</span></p>
          <div class="cta-row">
            <button class="cta" @click="celebrate">
              <span>🎉 Throw confetti</span>
            </button>
            <div class="status-pill" :class="{ pulse: !graduated }">
              {{ statusText }}
            </div>
          </div>
        </div>

        <div class="hero-cap">
          <GradCap />
        </div>
      </div>
    </section>

    <Heartbeat />

    <section class="stats">
      <div class="stat" v-for="s in stats" :key="s.label">
        <div class="stat-num">{{ s.display }}{{ s.suffix }}</div>
        <div class="stat-label">{{ s.label }}</div>
      </div>
    </section>

    <section class="bme">
      <div class="bme-text">
        <h2 class="section-title">
          <span class="dot"></span>
          Engineering a healthier world
        </h2>
        <p>
          Four years of late-night labs, circuit diagrams, biomechanics
          equations, and just enough Howling Cow ice cream to keep the
          neurons firing. Avery turned curiosity about <em>how the body
          works</em> into a degree that sits at the crossroads of
          medicine, engineering, and pure stubborn brilliance.
        </p>
        <ul class="chips">
          <li>🧬 Bioinstrumentation</li>
          <li>🫀 Biomechanics</li>
          <li>🧪 Tissue Engineering</li>
          <li>🤖 Medical Devices</li>
          <li>📊 Signal Processing</li>
          <li>💡 Senior Design</li>
        </ul>
      </div>
      <div class="bme-art">
        <DnaHelix />
      </div>
    </section>

    <section class="photos-section">
      <h2 class="section-title centered">
        <span class="dot"></span>
        Snapshots from the Pack
        <span class="dot"></span>
      </h2>
      <div class="photo-grid">
        <PhotoCard
          v-for="(p, i) in photos"
          :key="p.title"
          :src="p.src"
          :title="p.title"
          :alt="p.alt"
          :caption="p.caption"
          :style="{ animationDelay: i * 0.12 + 's' }"
          class="photo-rise"
        />
      </div>
    </section>

    <section class="timeline-section">
      <h2 class="section-title centered">
        <span class="dot"></span>
        The Wolfpack Journey
        <span class="dot"></span>
      </h2>
      <div class="timeline">
        <div
          v-for="(item, i) in timeline"
          :key="item.year"
          class="t-item"
          :style="{ animationDelay: i * 0.1 + 's' }"
        >
          <div class="t-year">{{ item.year }}</div>
          <div class="t-card">
            <div class="t-title">{{ item.title }}</div>
            <div class="t-body">{{ item.body }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="note">
      <div class="note-card">
        <div class="quote-mark">&ldquo;</div>
        <p class="note-body">
          From day one in Raleigh to the walk across the stage —
          we&rsquo;ve watched you build, fix, fail, retry, and conquer.
          You&rsquo;re going to do incredible things for medicine, for
          patients, and for everyone lucky enough to work with you.
        </p>
        <p class="note-sig">— Your very proud sister 🐺❤️</p>
      </div>
    </section>

    <footer class="foot">
      <div class="foot-line">
        <span>🎓</span>
        <span>Avery Murray</span>
        <span>·</span>
        <span>NC State '26</span>
        <span>·</span>
        <span>BME</span>
        <span>🎓</span>
      </div>
      <div class="foot-sub">Built with ❤️ by your sister</div>
    </footer>
  </div>
</template>

<script>
import Confetti from '@/components/Confetti.vue';
import GradCap from '@/components/GradCap.vue';
import DnaHelix from '@/components/DnaHelix.vue';
import Heartbeat from '@/components/Heartbeat.vue';
import PhotoCard from '@/components/PhotoCard.vue';

const PHOTO_BASE = process.env.BASE_URL + 'photos/';

const GRAD_DATE = new Date('2026-05-09T10:00:00-04:00');

export default {
  name: 'Home',
  components: { Confetti, GradCap, DnaHelix, Heartbeat, PhotoCard },
  data() {
    return {
      now: new Date(),
      tick: null,
      confettiCount: typeof window !== 'undefined' && window.innerWidth < 600 ? 45 : 100,
      photos: [
        {
          src: PHOTO_BASE + 'belltower.jpg',
          title: 'BELLTOWER DAY',
          alt: 'Avery in red graduation gown at the NC State Belltower',
          caption: 'Cap, gown, and the most iconic backdrop on campus.'
        },
        {
          src: PHOTO_BASE + 'senior-design.jpg',
          title: 'SENIOR DESIGN',
          alt: 'Avery showing off her senior design biomedical device',
          caption: 'Pumps, tubing, microcontroller — the prototype that actually worked.'
        },
        {
          src: PHOTO_BASE + 'engineering.jpg',
          title: 'ENGINEERING IN ACTION',
          alt: 'Avery with a biomedical engineering project',
          caption: 'Where curiosity meets cleverly placed wires.'
        }
      ],
      stats: [
        { label: 'Years at NC State', target: 4, display: 0, suffix: '' },
        { label: 'BME Courses Conquered', target: 42, display: 0, suffix: '+' },
        { label: 'Cups of Pack Coffee', target: 1287, display: 0, suffix: '' },
        { label: 'Lab Reports Submitted', target: 96, display: 0, suffix: '' },
        { label: 'Group-Project Survival', target: 100, display: 0, suffix: '%' }
      ],
      timeline: [
        {
          year: '2022',
          title: 'Welcome to the Pack 🐺',
          body: 'Move-in day, first calc class, first Talley fries. The journey begins.'
        },
        {
          year: '2023',
          title: 'Engineering Foundations',
          body: 'Statics, dynamics, circuits — and the discovery that coffee is a load-bearing material.'
        },
        {
          year: '2024',
          title: 'Diving Into BME',
          body: 'Bioinstrumentation, biomechanics, and the moment a heart-rate signal finally looked clean.'
        },
        {
          year: '2025',
          title: 'Senior Design Mode',
          body: 'Late nights in EB3, the prototype that finally worked, and a poster nobody wanted to take down.'
        },
        {
          year: '2026',
          title: 'Graduation 🎓',
          body: 'Cap. Gown. Stage. A whole new chapter — and the world has no idea what is coming.'
        }
      ]
    };
  },
  computed: {
    graduated() {
      return this.now >= GRAD_DATE;
    },
    statusText() {
      if (this.graduated) return '🎓 Just graduated!';
      const ms = GRAD_DATE - this.now;
      const days = Math.ceil(ms / (1000 * 60 * 60 * 24));
      return `T-${days} day${days === 1 ? '' : 's'} until graduation`;
    }
  },
  mounted() {
    this.animateStats();
    this.tick = setInterval(() => {
      this.now = new Date();
    }, 60000);
  },
  beforeDestroy() {
    if (this.tick) clearInterval(this.tick);
  },
  methods: {
    animateStats() {
      const duration = 2000;
      const start = performance.now();
      const targets = this.stats.map(s => s.target);
      const step = t => {
        const p = Math.min(1, (t - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        this.stats = this.stats.map((s, i) => ({
          ...s,
          display: Math.round(targets[i] * eased)
        }));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    celebrate() {
      const layer = document.createElement('div');
      layer.className = 'burst-layer';
      layer.style.cssText =
        'position:fixed;left:50%;top:50%;width:0;height:0;pointer-events:none;z-index:9999;';
      const colors = ['#CC0000', '#ffffff', '#ffd166', '#06d6a0', '#ef476f'];
      for (let i = 0; i < 80; i++) {
        const dot = document.createElement('span');
        const angle = (Math.PI * 2 * i) / 80;
        const dist = 200 + Math.random() * 320;
        const size = 6 + Math.random() * 8;
        dot.style.cssText = `
          position:absolute;left:0;top:0;
          width:${size}px;height:${size * 1.5}px;
          background:${colors[i % colors.length]};
          border-radius:2px;
          transform:translate(-50%,-50%);
          animation:burstFly 1.4s cubic-bezier(.2,.7,.3,1) forwards;
          --x:${Math.cos(angle) * dist}px;
          --y:${Math.sin(angle) * dist}px;
          --r:${Math.random() * 720}deg;
        `;
        layer.appendChild(dot);
      }
      document.body.appendChild(layer);
      setTimeout(() => layer.remove(), 1500);
    }
  }
};
</script>

<style scoped>
.home {
  position: relative;
  min-height: 100vh;
  padding: 0 0 80px;
  background: radial-gradient(ellipse at top, #2a0000 0%, #0a0000 70%);
  color: #fff;
  overflow: hidden;
  text-align: left;
}

.bg-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.45;
  animation: drift 18s ease-in-out infinite alternate;
}
.blob-a {
  width: 480px; height: 480px;
  background: #cc0000;
  top: -120px; left: -100px;
}
.blob-b {
  width: 360px; height: 360px;
  background: #ff4d4d;
  top: 30%; right: -100px;
  animation-duration: 22s;
}
.blob-c {
  width: 420px; height: 420px;
  background: #ffd166;
  bottom: -160px; left: 30%;
  opacity: 0.18;
  animation-duration: 26s;
}

@keyframes drift {
  0%   { transform: translate(0, 0) scale(1); }
  50%  { transform: translate(40px, -30px) scale(1.08); }
  100% { transform: translate(-30px, 20px) scale(0.95); }
}

.hero {
  position: relative;
  z-index: 2;
  max-width: 1100px;
  margin: 0 auto;
  padding: 60px 28px 40px;
}

.wolf-tag {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  font-family: 'Bungee', 'Fredoka', sans-serif;
  font-size: 14px;
  letter-spacing: 4px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 8px 18px;
  border-radius: 999px;
  margin-bottom: 24px;
}
.paw { display: inline-block; animation: wave 1.4s ease-in-out infinite; }
.paw:last-child { animation-delay: 0.7s; }
@keyframes wave {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(20deg); }
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 40px;
  align-items: center;
}

.kicker {
  font-family: 'Permanent Marker', cursive;
  color: #ffd166;
  font-size: 30px;
  margin: 0 0 4px;
  transform: rotate(-3deg);
  display: inline-block;
}

.name {
  font-family: 'Bungee', 'Fredoka', sans-serif;
  font-size: clamp(48px, 8vw, 96px);
  line-height: 0.95;
  margin: 0;
  letter-spacing: 1px;
  background: linear-gradient(180deg, #ffffff 0%, #ffd1d1 60%, #ff8080 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 6px 20px rgba(204, 0, 0, 0.5));
}
.char {
  display: inline-block;
  opacity: 0;
  transform: translateY(40px) rotate(-8deg);
  animation: pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
.space { width: 0.5em; display: inline-block; }
@keyframes pop {
  to { opacity: 1; transform: translateY(0) rotate(0deg); }
}

.degree {
  margin: 18px 0 6px;
  font-size: 20px;
  color: #ffe6e6;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.bme-badge {
  font-family: 'Bungee', sans-serif;
  background: #cc0000;
  color: #fff;
  padding: 4px 12px;
  border-radius: 8px;
  letter-spacing: 2px;
  font-size: 16px;
  box-shadow: 0 4px 12px rgba(204, 0, 0, 0.5);
  animation: badgePulse 2s ease-in-out infinite;
}
@keyframes badgePulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.year {
  font-family: 'Bungee', sans-serif;
  letter-spacing: 6px;
  color: rgba(255, 255, 255, 0.6);
  margin: 8px 0 24px;
  font-size: 14px;
}
.big-year {
  color: #fff;
  font-size: 22px;
  margin-left: 6px;
}

.cta-row {
  display: flex;
  gap: 14px;
  align-items: center;
  flex-wrap: wrap;
}
.cta {
  font-family: 'Fredoka', sans-serif;
  font-weight: 600;
  font-size: 16px;
  border: none;
  background: linear-gradient(135deg, #cc0000 0%, #ff4d4d 100%);
  color: #fff;
  padding: 14px 24px;
  border-radius: 999px;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(204, 0, 0, 0.45);
  transition: transform 0.2s, box-shadow 0.2s;
}
.cta:hover {
  transform: translateY(-2px) scale(1.03);
  box-shadow: 0 12px 32px rgba(204, 0, 0, 0.6);
}
.cta:active { transform: translateY(0) scale(0.98); }

.status-pill {
  font-family: 'Fredoka', sans-serif;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 14px;
}
.status-pill.pulse {
  animation: pillPulse 2s ease-in-out infinite;
}
@keyframes pillPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255, 77, 77, 0.5); }
  50% { box-shadow: 0 0 0 12px rgba(255, 77, 77, 0); }
}

.hero-cap {
  width: 100%;
  max-width: 360px;
  margin: 0 auto;
  animation: float 5s ease-in-out infinite;
}
@keyframes float {
  0%, 100% { transform: translateY(0) rotate(-3deg); }
  50% { transform: translateY(-14px) rotate(3deg); }
}

.stats {
  position: relative;
  z-index: 2;
  max-width: 1100px;
  margin: 60px auto 0;
  padding: 0 28px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}
.stat {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 18px;
  padding: 22px 16px;
  text-align: center;
  transition: transform 0.2s, background 0.2s;
}
.stat:hover {
  transform: translateY(-4px);
  background: rgba(204, 0, 0, 0.1);
}
.stat-num {
  font-family: 'Bungee', sans-serif;
  font-size: 38px;
  color: #fff;
  text-shadow: 0 2px 12px rgba(255, 77, 77, 0.5);
}
.stat-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 6px;
  letter-spacing: 1px;
}

.section-title {
  font-family: 'Bungee', sans-serif;
  font-size: clamp(24px, 3.5vw, 36px);
  color: #fff;
  margin: 0 0 24px;
  display: flex;
  align-items: center;
  gap: 14px;
}
.section-title.centered {
  justify-content: center;
  text-align: center;
}
.dot {
  width: 14px;
  height: 14px;
  background: #cc0000;
  border-radius: 50%;
  box-shadow: 0 0 14px #ff4d4d;
  display: inline-block;
}

.bme {
  position: relative;
  z-index: 2;
  max-width: 1100px;
  margin: 80px auto 0;
  padding: 0 28px;
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 40px;
  align-items: center;
}
.bme-text p {
  font-size: 17px;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.85);
}
.bme-text em { color: #ffd166; font-style: normal; font-weight: 600; }
.chips {
  list-style: none;
  padding: 0;
  margin: 24px 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.chips li {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 14px;
  transition: transform 0.2s, background 0.2s;
}
.chips li:hover {
  transform: translateY(-3px);
  background: rgba(204, 0, 0, 0.2);
  border-color: #cc0000;
}
.bme-art {
  height: 360px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.photos-section {
  position: relative;
  z-index: 2;
  max-width: 1100px;
  margin: 100px auto 0;
  padding: 0 28px;
}
.photo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-top: 30px;
}
.photo-rise {
  opacity: 0;
  transform: translateY(30px);
  animation: rise 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.timeline-section {
  position: relative;
  z-index: 2;
  max-width: 1100px;
  margin: 100px auto 0;
  padding: 0 28px;
}
.timeline {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 18px;
  margin-top: 30px;
}
.t-item {
  opacity: 0;
  transform: translateY(30px);
  animation: rise 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
@keyframes rise {
  to { opacity: 1; transform: translateY(0); }
}
.t-year {
  font-family: 'Bungee', sans-serif;
  font-size: 22px;
  color: #ff4d4d;
  margin-bottom: 8px;
  letter-spacing: 2px;
}
.t-card {
  background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 18px;
  height: 100%;
  transition: transform 0.25s, border-color 0.25s;
}
.t-card:hover {
  transform: translateY(-5px) rotate(-0.5deg);
  border-color: #cc0000;
}
.t-title {
  font-weight: 700;
  margin-bottom: 6px;
  color: #fff;
}
.t-body {
  font-size: 14px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.75);
}

.note {
  position: relative;
  z-index: 2;
  max-width: 800px;
  margin: 100px auto 0;
  padding: 0 28px;
}
.note-card {
  position: relative;
  background: linear-gradient(135deg, rgba(204,0,0,0.18) 0%, rgba(255,255,255,0.04) 100%);
  border: 1px solid rgba(204, 0, 0, 0.4);
  border-radius: 24px;
  padding: 40px 32px 32px;
  text-align: center;
}
.quote-mark {
  position: absolute;
  top: -20px;
  left: 24px;
  font-family: 'Bungee', serif;
  font-size: 100px;
  color: #cc0000;
  line-height: 1;
  text-shadow: 0 4px 18px rgba(204, 0, 0, 0.6);
}
.note-body {
  font-size: 19px;
  line-height: 1.7;
  margin: 0 0 16px;
  font-style: italic;
  color: #fff;
}
.note-sig {
  font-family: 'Permanent Marker', cursive;
  color: #ffd166;
  font-size: 22px;
  margin: 0;
}

.foot {
  position: relative;
  z-index: 2;
  text-align: center;
  margin-top: 80px;
  padding: 30px 20px;
  color: rgba(255, 255, 255, 0.5);
}
.foot-line {
  font-family: 'Bungee', sans-serif;
  letter-spacing: 3px;
  font-size: 13px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}
.foot-sub {
  font-size: 12px;
  margin-top: 8px;
  font-style: italic;
}

@media (max-width: 900px) {
  .hero { padding: 44px 20px 28px; }
  .hero-grid { grid-template-columns: 1fr; gap: 24px; }
  .hero-cap { max-width: 220px; order: -1; }
  .bme { grid-template-columns: 1fr; gap: 28px; padding: 0 20px; margin-top: 60px; }
  .bme-art { height: 280px; }
  .photos-section,
  .timeline-section { padding: 0 20px; margin-top: 70px; }
  .stats { padding: 0 20px; gap: 12px; }
  .note { padding: 0 20px; margin-top: 70px; }
  .quote-mark { font-size: 70px; left: 16px; top: -12px; }
}

@media (max-width: 600px) {
  .hero { padding: 32px 16px 20px; }
  .wolf-tag {
    font-size: 11px;
    letter-spacing: 2px;
    padding: 6px 14px;
    margin-bottom: 18px;
  }
  .kicker { font-size: 24px; }
  .name { font-size: clamp(40px, 14vw, 64px); letter-spacing: 0; }
  .degree { font-size: 16px; gap: 8px; }
  .bme-badge { font-size: 14px; padding: 3px 10px; }
  .year { font-size: 12px; letter-spacing: 4px; }
  .big-year { font-size: 18px; }
  .cta-row { gap: 10px; }
  .cta { padding: 12px 20px; font-size: 15px; width: 100%; }
  .status-pill { font-size: 13px; padding: 8px 14px; width: 100%; text-align: center; }
  .hero-cap { max-width: 180px; }

  .stats {
    grid-template-columns: repeat(2, 1fr);
    margin-top: 40px;
    padding: 0 16px;
  }
  .stat { padding: 16px 10px; border-radius: 14px; }
  .stat-num { font-size: 28px; }
  .stat-label { font-size: 11px; }

  .section-title { font-size: 22px; gap: 10px; }
  .dot { width: 10px; height: 10px; }

  .bme { padding: 0 16px; margin-top: 50px; }
  .bme-text p { font-size: 15px; }
  .bme-art { height: 220px; }
  .chips li { font-size: 12px; padding: 6px 10px; }

  .photos-section,
  .timeline-section { padding: 0 16px; margin-top: 56px; }
  .photo-grid { grid-template-columns: 1fr; gap: 16px; }
  .timeline { grid-template-columns: 1fr; gap: 12px; }

  .note { padding: 0 16px; margin-top: 56px; }
  .note-card { padding: 30px 22px 22px; border-radius: 18px; }
  .note-body { font-size: 16px; }
  .note-sig { font-size: 18px; }

  .blob { filter: blur(50px); opacity: 0.35; }
  .blob-a { width: 280px; height: 280px; }
  .blob-b { width: 220px; height: 220px; }
  .blob-c { width: 240px; height: 240px; }

  .foot { margin-top: 56px; padding: 22px 16px; }
  .foot-line { font-size: 11px; letter-spacing: 2px; gap: 6px; }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
}
</style>

<style>
@keyframes burstFly {
  0%   { transform: translate(-50%, -50%) rotate(0deg); opacity: 1; }
  100% { transform: translate(calc(-50% + var(--x)), calc(-50% + var(--y))) rotate(var(--r)); opacity: 0; }
}
</style>
