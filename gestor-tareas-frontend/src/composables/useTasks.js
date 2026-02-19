import { ref, onMounted } from 'vue'
import * as taskService from '../services/taskService'

export function useTasks() {
  const tasks = ref([])
  const loading = ref(false)
  const error = ref(null)

  const fetchTasks = async () => {
    loading.value = true
    try {
      const response = await taskService.getTasks()
      tasks.value = response.data.data
    } catch (err) {
      error.value = 'Error loading tasks'
    } finally {
      loading.value = false
    }
  }

  const addTask = async (payload) => {
    await taskService.createTask(payload)
    await fetchTasks()
  }

  const toggleTask = async (task) => {
    await taskService.updateTask(task.id, {
      completed: !task.completed
    })
    await fetchTasks()
  }

  const removeTask = async (id) => {
    await taskService.deleteTask(id)
    await fetchTasks()
  }

  onMounted(fetchTasks)

  return {
    tasks,
    loading,
    error,
    addTask,
    toggleTask,
    removeTask
  }
}
