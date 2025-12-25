import { reactive } from "vue";

const state = reactive({
  rooms: [
    {
      id: "room-1",
      label: "01",
      title: "Invocation",
      subtitle: "Calibrate the senses.",
    },
    {
      id: "room-2",
      label: "02",
      title: "Discipline",
      subtitle: "Precision through repetition.",
    },
    {
      id: "room-3",
      label: "03",
      title: "Velocity",
      subtitle: "Momentum without noise.",
    },
    {
      id: "room-4",
      label: "04",
      title: "Focus",
      subtitle: "Remove the unnecessary.",
    },
    {
      id: "room-5",
      label: "05",
      title: "Resonance",
      subtitle: "What stays after impact.",
    },
    {
      id: "room-6",
      label: "06",
      title: "Zero Limits",
      subtitle: "The threshold redefined.",
    },
  ],
  visited: new Set(),
  currentId: "hub", 
});

export function userExperienceState() {
  function markVisited(id) {
    state.visited.add(id);
  }

  function isVisited(id) {
    return state.visited.has(id);
  }

  function setCurrent(id) {
    state.currentId = id;
  }

  return { state, markVisited, isVisited, setCurrent };
}
