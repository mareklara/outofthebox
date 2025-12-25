<template>
  <div>
    <div class="atmosphere"></div>
    <div class="grain"></div>

    <HallNav />

    <DoorIntro @entered="scrollToHero" />
    <HeroScene ref="heroRef" />

    <HallHub />

    <SceneRoom v-for="room in state.rooms" :key="room.id" :room="room" />

    <SceneRoom v-for="room in state.rooms" :key="room.id" :room="room" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import DoorIntro from "./components/DoorIntro.vue";
import HeroScene from "./components/HeroScene.vue";
import SceneRoom from "./components/SceneRoom.vue";
import HallNav from "./components/HallNav.vue";
import HallHub from "./components/HallHub.vue";
import { userExperienceState } from "./Composables/userExperienceState";

const heroRef = ref(null);
const { state } = userExperienceState();

function scrollToHero() {
  heroRef.value?.scrollIntoView();
}
</script>
