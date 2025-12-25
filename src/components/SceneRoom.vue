<template>
  <section :id="room.id" ref="root" class="section room">
    <div class="bg">
      <div class="shape shapeA" ref="shapeA"></div>
      <div class="shape shapeB" ref="shapeB"></div>
      <div class="shape shapeC" ref="shapeC"></div>
    </div>

    <div class="container content">
      <div class="kicker">Room {{ room.label }}</div>
      <h2 class="h2" ref="titleEl">{{ room.title }}</h2>
      <p class="p" ref="subEl">{{ room.subtitle }}</p>

      <div class="panel" ref="panelEl">
        <div class="panelTop">
          <span class="chip">SCROLL</span>
          <span class="chip">PINNED</span>
          <span class="chip">SCRUB</span>
        </div>
        <div class="panelBody">
          <div class="line"></div>
          <p class="p">
            This scene uses ScrollTrigger pinning and a scrubbed timeline. When
            you enter the scene, it marks the room as visited.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { gsap } from "../gsap";
import { userExperienceState } from "../Composables/userExperienceState";

const props = defineProps({
  room: { type: Object, required: true },
});

const { markVisited, setCurrent } = userExperienceState();

const root = ref(null);
const shapeA = ref(null);
const shapeB = ref(null);
const shapeC = ref(null);
const titleEl = ref(null);
const subEl = ref(null);
const panelEl = ref(null);

let ctx;

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.set([titleEl.value, subEl.value, panelEl.value], {
      opacity: 0,
      y: 28,
    });
    gsap.set(shapeA.value, { y: 0, scale: 1.08 });
    gsap.set(shapeB.value, { y: 0, scale: 1.05 });
    gsap.set(shapeC.value, { y: 0, scale: 1.03 });

    gsap
      .timeline({
        scrollTrigger: {
  trigger: root.value,
  start: "top top",
  end: "+=220%",
  scrub: 1,
  pin: true,
  anticipatePin: 1,
  invalidateOnRefresh: true,
  onEnter: () => { markVisited(props.room.id); setCurrent(props.room.id) },
  onEnterBack: () => { markVisited(props.room.id); setCurrent(props.room.id) },
}

      })
      .to(shapeA.value, { y: -70, scale: 1.02, ease: "none" }, 0)
      .to(shapeB.value, { y: -40, scale: 1.01, ease: "none" }, 0)
      .to(shapeC.value, { y: -18, scale: 1.0, ease: "none" }, 0)
      .to(titleEl.value, { opacity: 1, y: 0, duration: 0.3 }, 0.1)
      .to(subEl.value, { opacity: 1, y: 0, duration: 0.3 }, 0.16)
      .to(panelEl.value, { opacity: 1, y: 0, duration: 0.35 }, 0.22);
  }, root.value);
});

onBeforeUnmount(() => ctx?.revert());
</script>

<style scoped>
.room {
  background: radial-gradient(
      1000px 600px at 20% 20%,
      rgba(99, 255, 122, 0.06),
      transparent 55%
    ),
    radial-gradient(
      900px 520px at 80% 70%,
      rgba(244, 246, 248, 0.05),
      transparent 60%
    ),
    linear-gradient(180deg, rgba(255, 255, 255, 0.01), rgba(0, 0, 0, 0.55));
}

.bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.shape {
  position: absolute;
  inset: -12%;
  border-radius: 22px;
  opacity: 0.9;
  will-change: transform;
}

.shapeA {
  background: radial-gradient(
      520px 280px at 30% 35%,
      rgba(99, 255, 122, 0.2),
      transparent 60%
    ),
    repeating-linear-gradient(
      90deg,
      rgba(244, 246, 248, 0.07) 0 1px,
      rgba(0, 0, 0, 0) 1px 30px
    );
  filter: blur(2px);
}

.shapeB {
  background: radial-gradient(
      460px 240px at 70% 55%,
      rgba(244, 246, 248, 0.08),
      transparent 62%
    ),
    repeating-linear-gradient(
      0deg,
      rgba(244, 246, 248, 0.05) 0 1px,
      rgba(0, 0, 0, 0) 1px 18px
    );
  filter: blur(1px);
}

.shapeC {
  background: radial-gradient(
      700px 360px at 55% 60%,
      rgba(0, 0, 0, 0),
      rgba(0, 0, 0, 0.65)
    ),
    linear-gradient(90deg, rgba(255, 255, 255, 0.02), rgba(0, 0, 0, 0.18));
  opacity: 0.95;
}

.content {
  position: relative;
  z-index: 2;
  display: grid;
  gap: 10px;
  align-content: center;
  padding: 96px 0;
}

.panel {
  margin-top: 18px;
  border: 1px solid rgba(244, 246, 248, 0.12);
  border-radius: 16px;
  background: rgba(0, 0, 0, 0.24);
  backdrop-filter: blur(10px);
  overflow: hidden;
}

.panelTop {
  display: flex;
  gap: 8px;
  padding: 14px 14px 0;
}

.chip {
  font-size: 11px;
  letter-spacing: 0.18em;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid rgba(244, 246, 248, 0.14);
  color: rgba(244, 246, 248, 0.72);
}

.panelBody {
  padding: 14px;
  display: grid;
  gap: 12px;
}

.line {
  height: 1px;
  background: linear-gradient(
    90deg,
    rgba(99, 255, 122, 0.55),
    rgba(244, 246, 248, 0.1)
  );
}
</style>
