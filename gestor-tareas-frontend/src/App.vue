<script setup>
import { ref, computed, onMounted } from "vue";
import axios from "axios";

import TaskForm from "./components/TaskForm.vue";
import TaskFilters from "./components/TaskFilters.vue";
import TaskTable from "./components/TaskTable.vue";

const API = "http://127.0.0.1:8000/api/v1/tasks";

const tasks = ref([]);
const title = ref("");
const description = ref("");
const editingId = ref(null);
const mensaje = ref("");
const buscarId = ref("");
const filtroEstado = ref("todas");

const mostrarMensaje = (txt) => {
  mensaje.value = txt;
  setTimeout(() => (mensaje.value = ""), 3000);
};

const cargarTareas = async () => {
  const res = await axios.get(API);
  tasks.value = res.data.data;
};

const tareasFiltradas = computed(() => {
  let resultado = tasks.value;

  if (buscarId.value.trim()) {
    resultado = resultado.filter(
      t => t.id.toString() === buscarId.value.trim()
    );
  }

  if (filtroEstado.value === "pendientes")
    resultado = resultado.filter(t => !t.completed);

  if (filtroEstado.value === "completadas")
    resultado = resultado.filter(t => t.completed);

  return resultado;
});

const limpiarFormulario = () => {
  title.value = "";
  description.value = "";
  editingId.value = null;
};

const guardarTarea = async () => {
  if (!title.value.trim() || !description.value.trim()) {
    mostrarMensaje("Título y descripción obligatorios");
    return;
  }

  try {
    if (editingId.value) {
      await axios.put(`${API}/${editingId.value}`, {
        title: title.value,
        description: description.value,
      });
      mostrarMensaje("Tarea actualizada");
    } else {
      await axios.post(API, {
        title: title.value,
        description: description.value,
      });
      mostrarMensaje("Tarea creada");
    }

    limpiarFormulario();
    cargarTareas();
  } catch {
    mostrarMensaje("Error guardando tarea");
  }
};

const editarTarea = (task) => {
  title.value = task.title;
  description.value = task.description;
  editingId.value = task.id;
};

const eliminarTarea = async (id) => {
  if (!confirm("¿Eliminar tarea?")) return;

  await axios.delete(`${API}/${id}`);
  mostrarMensaje("Tarea eliminada");
  cargarTareas();
};

const toggleEstado = async (task) => {
  await axios.put(`${API}/${task.id}`, {
    completed: !task.completed,
  });

  mostrarMensaje("Estado actualizado");
  cargarTareas();
};

onMounted(cargarTareas);
</script>

<template>
  <div class="container">
    <h1>Gestor de Tareas</h1>

    <p v-if="mensaje" class="mensaje">{{ mensaje }}</p>

    <TaskForm
      v-model:title="title"
      v-model:description="description"
      :editingId="editingId"
      @guardar="guardarTarea"
    />

    <TaskFilters
      v-model:buscarId="buscarId"
      v-model:filtroEstado="filtroEstado"
    />

    <TaskTable
      :tasks="tareasFiltradas"
      @editar="editarTarea"
      @eliminar="eliminarTarea"
      @estado="toggleEstado"
    />
  </div>
</template>

<style>
body {
  margin: 0;
  background: #0f172a;
  color: white;
  font-family: Arial;
}

.container {
  max-width: 1200px;
  margin: auto;
  padding: 40px;
}

h1 {
  text-align: center;
  margin-bottom: 25px;
}

.mensaje {
  text-align: center;
  color: #22c55e;
  margin-bottom: 15px;
}
</style>
