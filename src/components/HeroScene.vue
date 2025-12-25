<template>
  <section ref="root" class="section hero">
    <div class="bg">
      <div class="layer layerA" ref="layerA"></div>
      <div class="layer layerB" ref="layerB"></div>
      <div class="layer layerC" ref="layerC"></div>
    </div>

    <div class="container content">
      <div class="kicker">Scroll-driven choreography</div>
      <h2 class="h2" ref="headline">
        A replacement for 3D is not an object. It’s timing, depth, and
        atmosphere.
      </h2>
      <div class="hr spacer"></div>
      <p class="p" ref="body">
        Enjoy the following 6 rooms as you scroll throught my room. - Marco Lara
        Vue JS - GSAP
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { gsap, ScrollTrigger } from "../gsap";

const root = ref(null);
const layerA = ref(null);
const layerB = ref(null);
const layerC = ref(null);
const headline = ref(null);
const body = ref(null);

let ctx;

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.set([headline.value, body.value], { opacity: 0, y: 24 });
    gsap.set(layerA.value, { y: 0, scale: 1.08 });
    gsap.set(layerB.value, { y: 0, scale: 1.04 });
    gsap.set(layerC.value, { y: 0, scale: 1.02 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root.value,
        start: "top top",
        end: "+=200%",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.to(layerA.value, { y: -60, scale: 1.02, ease: "none" }, 0)
      .to(layerB.value, { y: -35, scale: 1.01, ease: "none" }, 0)
      .to(layerC.value, { y: -18, scale: 1.0, ease: "none" }, 0)
      .to(headline.value, { opacity: 1, y: 0, duration: 0.35 }, 0.12)
      .to(body.value, { opacity: 1, y: 0, duration: 0.35 }, 0.22);
  }, root.value);

  ScrollTrigger.refresh();
});

onBeforeUnmount(() => ctx?.revert());

defineExpose({
  scrollIntoView() {
    root.value?.scrollIntoView({ behavior: "smooth" });
  },
});
</script>

<style scoped>
.hero {
  background: radial-gradient(
      1200px 700px at 50% 25%,
      rgba(99, 255, 122, 0.08),
      transparent 60%
    ),
    linear-gradient(180deg, rgba(255, 255, 255, 0.02), rgba(0, 0, 0, 0.55));
}

.bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.layer {
  position: absolute;
  inset: -10%;
  border-radius: 24px;
  opacity: 0.85;
  will-change: transform;
}

.layerA {
  background: radial-gradient(
      600px 320px at 35% 35%,
      rgba(99, 255, 122, 0.22),
      transparent 62%
    ),
    repeating-linear-gradient(
      90deg,
      rgba(244, 246, 248, 0.08) 0 1px,
      rgba(0, 0, 0, 0) 1px 26px
    );
  filter: blur(2px);
}

.layerB {
  background: radial-gradient(
      520px 260px at 70% 55%,
      rgba(244, 246, 248, 0.08),
      transparent 60%
    ),
    repeating-linear-gradient(
      0deg,
      rgba(244, 246, 248, 0.05) 0 1px,
      rgba(0, 0, 0, 0) 1px 18px
    );
  filter: blur(1px);
}

.layerC {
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
  gap: 16px;
  align-content: center;
  padding: 96px 0;
}

.spacer {
  margin: 12px 0;
}
</style>
