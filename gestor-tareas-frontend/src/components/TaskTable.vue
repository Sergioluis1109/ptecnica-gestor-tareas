<script setup>
const props = defineProps(["tasks"]);
const emit = defineEmits(["editar","eliminar","estado"]);
</script>

<template>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Título</th>
        <th>Descripción</th>
        <th>Estado</th>
        <th>Acciones</th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="task in tasks" :key="task.id">
        <td>{{ task.id }}</td>
        <td>{{ task.title }}</td>
        <td>{{ task.description }}</td>
        <td>{{ task.completed ? "Completada" : "Pendiente" }}</td>

        <td class="acciones">
          <button class="editar" @click="emit('editar',task)">Editar</button>
          <button class="estado" @click="emit('estado',task)">Estado</button>
          <button class="eliminar" @click="emit('eliminar',task.id)">Eliminar</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  background: #1e293b;
}

th, td {
  padding: 14px;
  border-bottom: 1px solid #334155;
}

.acciones {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.editar { background:#f59e0b;color:white;border:none;padding:8px;border-radius:6px; }
.estado { background:#22c55e;color:white;border:none;padding:8px;border-radius:6px; }
.eliminar { background:#ef4444;color:white;border:none;padding:8px;border-radius:6px; }
</style>
