<script setup>
import { ref } from 'vue'
import { useTasks } from '../composables/useTasks'

const { tasks, loading, error, addTask, toggleTask, removeTask } = useTasks()

const title = ref('')
const description = ref('')

const submit = async () => {
  if (!title.value) return

  await addTask({
    title: title.value,
    description: description.value
  })

  title.value = ''
  description.value = ''
}
</script>

<template>
  <div>
    <h1>Task Manager</h1>

    <input v-model="title" placeholder="Title" />
    <input v-model="description" placeholder="Description" />
    <button @click="submit">Add</button>

    <p v-if="loading">Loading...</p>
    <p v-if="error">{{ error }}</p>

    <ul>
      <li v-for="task in tasks" :key="task.id">
        {{ task.title }}
        <button @click="toggleTask(task)">Toggle</button>
        <button @click="removeTask(task.id)">Delete</button>
      </li>
    </ul>
  </div>
</template>
