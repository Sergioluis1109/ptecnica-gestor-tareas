<script setup>
const props = defineProps(["buscarId","filtroEstado"]);
const emit = defineEmits(["update:buscarId","update:filtroEstado"]);
</script>

<template>
  <div class="filtros">
    <input
      :value="buscarId"
      @input="emit('update:buscarId',$event.target.value)"
      placeholder="Buscar por ID"
    />

    <button @click="emit('update:filtroEstado','todas')">Todas</button>
    <button @click="emit('update:filtroEstado','pendientes')">Pendientes</button>
    <button @click="emit('update:filtroEstado','completadas')">Completadas</button>
  </div>
</template>

<style scoped>
.filtros {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 25px;
}

input {
  padding: 12px;
  border-radius: 8px;
  border: none;
  width: 200px;
}

button {
  padding: 10px 18px;
  border-radius: 8px;
  border: none;
  background: #334155;
  color: white;
}
</style>
