<template>
  <section ref="root" class="section door">
    <div class="doorFrame">
      <div class="doorPanel left" ref="leftDoor"></div>
      <div class="doorPanel right" ref="rightDoor"></div>

      <div class="glow" ref="glow"></div>

      <div class="centerUI">
        <div class="kicker">Marco Lara</div>
        <h1 class="h1 title">Enter my Place</h1>
        <p class="p sub">
          A cinematic, scroll-driven exploration built in Vue + GSAP.
        </p>

        <button class="enterBtn" :disabled="opening" @click="openDoor">
          {{ opening ? "Opening..." : "Enter" }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { gsap } from "../gsap";

const emit = defineEmits(["entered"]);

const root = ref(null);
const leftDoor = ref(null);
const rightDoor = ref(null);
const glow = ref(null);

const opening = ref(false);
let ctx;

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.set([leftDoor.value, rightDoor.value], { x: 0 });
    gsap.set(glow.value, { opacity: 0, scale: 0.98 });
  }, root.value);
});

onBeforeUnmount(() => ctx?.revert());

function openDoor() {
  if (opening.value) return;
  opening.value = true;

  gsap
    .timeline({
      defaults: { ease: "power3.inOut" },
      onComplete: () => emit("entered"),
    })
    .to(glow.value, { opacity: 1, duration: 0.35 })
    .to(leftDoor.value, { x: "-105%", duration: 0.95 }, 0)
    .to(rightDoor.value, { x: "105%", duration: 0.95 }, 0)
    .to(root.value, { opacity: 0, duration: 0.5 }, 0.75)
    .set(root.value, { display: "none" });
}
</script>

<style scoped>
.door {
  background: radial-gradient(
      1000px 600px at 50% 30%,
      rgba(99, 255, 122, 0.08),
      transparent 60%
    ),
    linear-gradient(180deg, rgba(255, 255, 255, 0.02), rgba(0, 0, 0, 0.35));
}

.doorFrame {
  position: relative;
  width: min(1200px, calc(100% - 48px));
  height: min(80vh, 720px);
  border: 1px solid rgba(244, 246, 248, 0.14);
  border-radius: 18px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.02);
}

.doorPanel {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 50%;
  background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.04),
      rgba(0, 0, 0, 0.25)
    ),
    repeating-linear-gradient(
      90deg,
      rgba(244, 246, 248, 0.08) 0 1px,
      rgba(0, 0, 0, 0) 1px 10px
    );
}

.left {
  left: 0;
  border-right: 1px solid rgba(244, 246, 248, 0.1);
}
.right {
  right: 0;
  border-left: 1px solid rgba(244, 246, 248, 0.1);
}

.glow {
  position: absolute;
  inset: -20%;
  background: radial-gradient(
    circle at center,
    rgba(99, 255, 122, 0.35),
    transparent 50%
  );
  filter: blur(18px);
}

.centerUI {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  text-align: center;
  padding: 24px;
  gap: 10px;
}

.title {
  margin-top: 8px;
}
.sub {
  max-width: 58ch;
  margin: 0 auto;
}

.enterBtn {
  margin: 18px auto 0;
  padding: 12px 18px;
  border-radius: 999px;
  border: 1px solid rgba(99, 255, 122, 0.45);
  background: rgba(99, 255, 122, 0.08);
  color: var(--fg);
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease;
}
.enterBtn:hover {
  transform: translateY(-1px);
  background: rgba(99, 255, 122, 0.14);
}
.enterBtn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
