<template>
  <nav class="hallNav" aria-label="Hall navigation">
    <div class="rail"></div>

    <button
      v-for="room in state.rooms"
      :key="room.id"
      class="node"
      :class="{
        visited: isVisited(room.id),
        active: state.currentId === room.id,
      }"
      @click="scrollTo(room.id)"
      :aria-label="`Go to ${room.title}`"
    >
      <span class="dot"></span>
      <span class="label">{{ room.label }}</span>
    </button>
  </nav>
</template>

<script setup>
import { gsap } from "../gsap";
import { userExperienceState } from "../Composables/userExperienceState";

const { state, isVisited } = userExperienceState();

function scrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;

  gsap.to(window, {
    duration: 1.05,
    ease: "power2.out",
    scrollTo: { y: el, autoKill: true },
  });
}
</script>

<style scoped>
.hallNav {
  position: fixed;
  right: 18px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 80;
  display: grid;
  gap: 10px;
  padding: 12px 10px;
  border: 1px solid rgba(244, 246, 248, 0.12);
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.22);
  backdrop-filter: blur(8px);
}

.rail {
  position: absolute;
  left: 50%;
  top: 16px;
  bottom: 16px;
  width: 1px;
  transform: translateX(-50%);
  background: rgba(244, 246, 248, 0.14);
}

.node {
  position: relative;
  display: grid;
  grid-template-columns: 12px auto;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border: 0;
  background: transparent;
  color: rgba(244, 246, 248, 0.78);
  cursor: pointer;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  border: 1px solid rgba(244, 246, 248, 0.35);
  background: rgba(244, 246, 248, 0.06);
  transition: transform 0.15s ease, background 0.15s ease,
    border-color 0.15s ease;
}

.label {
  font-size: 11px;
  letter-spacing: 0.18em;
}

.node:hover .dot {
  transform: scale(1.08);
  border-color: rgba(99, 255, 122, 0.55);
}

.visited {
  color: rgba(99, 255, 122, 0.92);
}

.visited .dot {
  border-color: rgba(99, 255, 122, 0.75);
  background: rgba(99, 255, 122, 0.2);
}

.active .dot{
  border-color: rgba(99,255,122,.95);
  box-shadow: 0 0 18px rgba(99,255,122,.35);
  transform: scale(1.12);
}

.active{
  color: rgba(244,246,248,.95);
}

</style>
