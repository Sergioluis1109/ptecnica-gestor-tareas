import api from './api'

export const obtenerTareas = () => api.get('/tasks')

export const crearTarea = (data) => api.post('/tasks', data)

export const actualizarTarea = (id, data) => api.put(`/tasks/${id}`, data)

export const eliminarTarea = (id) => api.delete(`/tasks/${id}`)
