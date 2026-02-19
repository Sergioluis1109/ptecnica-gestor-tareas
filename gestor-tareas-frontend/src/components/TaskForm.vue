<script setup>
const props = defineProps(["title", "description", "editingId"]);
const emit = defineEmits(["update:title","update:description","guardar"]);
</script>

<template>
  <div class="formulario">
    <input
      :value="title"
      @input="emit('update:title',$event.target.value)"
      placeholder="Título"
    />

    <input
      :value="description"
      @input="emit('update:description',$event.target.value)"
      placeholder="Descripción"
    />

    <button class="btn-principal" @click="emit('guardar')">
      {{ editingId ? "Actualizar" : "Crear" }}
    </button>
  </div>
</template>

<style scoped>
.formulario {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 25px;
}

input {
  padding: 12px;
  border-radius: 8px;
  border: none;
  width: 230px;
}

button {
  padding: 10px 18px;
  border-radius: 8px;
  border: none;
  font-weight: bold;
  color: white;
  background: #2563eb;
}
</style>
