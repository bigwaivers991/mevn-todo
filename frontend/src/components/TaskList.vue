<template>
  <div v-if="tasks.length" class="space-y-3">
    <div
      v-for="task in tasks"
      :key="task._id"
      class="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200"
    >
      <label class="flex items-center space-x-3 w-full cursor-pointer">
        <input
          type="checkbox"
          v-model="task.completed"
          @change="updateTask(task)"
          class="h-5 w-5 accent-indigo-500 transition-transform duration-150"
        />
        <span
          :class="{ 'line-through text-gray-400 italic': task.completed }"
          class="text-lg flex-grow"
        >
          {{ task.title }}
        </span>
      </label>
      <button
        @click="deleteTask(task._id)"
        class="text-red-500 hover:text-red-600 transition-colors text-xl font-bold"
        title="Delete task"
      >
        ✕
      </button>
    </div>
  </div>
  <p v-else class="text-center text-gray-400 mt-6 italic">
    No tasks yet — add one above!
  </p>
</template>

<script setup>
import axios from "axios";

const props = defineProps({ tasks: Array });
const emit = defineEmits(["updated", "deleted"]);

const updateTask = async (task) => {
  await axios.put(`${import.meta.env.VITE_API_URL}/api/tasks/${task._id}`, {
    completed: task.completed,
  });
  emit("updated");
};

const deleteTask = async (id) => {
  await axios.delete(`${import.meta.env.VITE_API_URL}/api/tasks/${id}`);
  emit("deleted");
};
</script>
