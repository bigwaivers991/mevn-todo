<template>
  <section>
    <TaskForm @added="fetchTasks" />
    <TaskList :tasks="tasks" @updated="fetchTasks" @deleted="fetchTasks" />
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import TaskForm from "../components/TaskForm.vue";
import TaskList from "../components/TaskList.vue";

const tasks = ref([]);

const fetchTasks = async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/tasks`);
  tasks.value = res.data;
};

onMounted(fetchTasks);
</script>
