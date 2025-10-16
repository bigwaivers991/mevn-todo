<template>
  <form @submit.prevent="addTask" class="flex mb-6 shadow-sm">
    <input
      v-model="title"
      placeholder="Add a new task..."
      class="flex-grow p-3 border border-gray-300 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
      required
    />
    <button
      class="bg-gradient-to-r from-indigo-500 to-blue-500 text-white px-6 py-3 rounded-r-xl hover:opacity-90 active:scale-95 transition-transform duration-200"
    >
      Add
    </button>
  </form>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const emit = defineEmits(["added"]);
const title = ref("");

const addTask = async () => {
  if (!title.value.trim()) return;
  await axios.post(`${import.meta.env.VITE_API_URL}/api/tasks`, { title: title.value });
  title.value = "";
  emit("added");
};
</script>
