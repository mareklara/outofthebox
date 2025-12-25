<template>
  <section ref="root" class="section hub" id="hub">
    <div class="container hubInner">
      <div class="left">
        <div class="kicker">My Place</div>
        <h2 class="h2">Choose a room. Mark it visited.</h2>
        <p class="p">
          This hub replaces the 3D navigation with a cinematic 2D interface.
          Each room is a pinned scroll scene. Your progress is tracked.
        </p>

        <div class="progress">
          <span class="pill">
            VISITED <b>{{ visitedCount }}</b> / <b>{{ total }}</b>
          </span>
          <span class="pill subtle"> ACCENT <span class="swatch"></span> </span>
        </div>
      </div>

      <div class="right">
        <div class="grid">
          <button
            v-for="room in state.rooms"
            :key="room.id"
            class="tile"
            :class="{ visited: isVisited(room.id) }"
            @click="go(room.id)"
          >
            <div class="tileTop">
              <span class="num">{{ room.label }}</span>
              <span class="tag">{{
                isVisited(room.id) ? "VISITED" : "ENTER"
              }}</span>
            </div>

            <div class="tileTitle">{{ room.title }}</div>
            <div class="tileSub">{{ room.subtitle }}</div>

            <div class="tileLine"></div>
          </button>
        </div>

        <div class="orbits" aria-hidden="true"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { userExperienceState } from "../Composables/userExperienceState";
import { gsap, ScrollTrigger } from "../gsap";

const root = ref(null);
const { state, isVisited, setCurrent } = userExperienceState();

const visitedCount = computed(() => state.visited.size);
const total = computed(() => state.rooms.length);

let st;

onMounted(() => {
  st = ScrollTrigger.create({
    trigger: root.value,
    start: "top center",
    end: "bottom center",
    onEnter: () => setCurrent("hub"),
    onEnterBack: () => setCurrent("hub"),
  });
});

onBeforeUnmount(() => st?.kill());

function go(id) {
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
.hub {
  min-height: 90vh;
  background: radial-gradient(
      900px 520px at 15% 25%,
      rgba(99, 255, 122, 0.07),
      transparent 60%
    ),
    radial-gradient(
      900px 520px at 85% 70%,
      rgba(244, 246, 248, 0.05),
      transparent 60%
    ),
    linear-gradient(180deg, rgba(255, 255, 255, 0.01), rgba(0, 0, 0, 0.55));
}

.hubInner {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 28px;
  align-items: center;
  padding: 92px 0;
}

@media (max-width: 980px) {
  .hubInner {
    grid-template-columns: 1fr;
    padding: 72px 0;
  }
}

.left {
  display: grid;
  gap: 14px;
}

.progress {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 8px;
}

.pill {
  border: 1px solid rgba(244, 246, 248, 0.12);
  border-radius: 999px;
  padding: 8px 12px;
  background: rgba(0, 0, 0, 0.22);
  backdrop-filter: blur(10px);
  color: rgba(244, 246, 248, 0.78);
  font-size: 12px;
  letter-spacing: 0.12em;
}
.pill b {
  color: var(--fg);
  letter-spacing: 0.06em;
}
.pill.subtle {
  color: rgba(244, 246, 248, 0.62);
}

.swatch {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: rgba(99, 255, 122, 0.85);
  margin-left: 8px;
  box-shadow: 0 0 18px rgba(99, 255, 122, 0.35);
}

.right {
  position: relative;
}
</style>
