<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <!-- Header -->
        <div class="flex justify-between items-center mb-8">
          <div>
            <h2 class="text-3xl font-bold text-gray-900">Lista de Usuarios</h2>
            <p class="mt-2 text-gray-600">Total: {{ usuarios.length }} usuarios registrados</p>
          </div>
          <button
            @click="abrirModalCrear"
            class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center gap-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Nuevo Usuario
          </button>
        </div>

        <!-- Mensaje de estado -->
        <div 
          v-if="mensaje" 
          :class="[
            'mb-6 p-4 rounded-lg flex items-start gap-3',
            mensaje.tipo === 'success' 
              ? 'bg-green-50 border border-green-200' 
              : 'bg-red-50 border border-red-200'
          ]"
        >
          <svg 
            v-if="mensaje.tipo === 'success'"
            class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <svg 
            v-else
            class="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p :class="mensaje.tipo === 'success' ? 'text-green-800' : 'text-red-800'">
            {{ mensaje.texto }}
          </p>
        </div>

        <!-- Loading -->
        <div v-if="cargando" class="text-center py-12">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p class="mt-4 text-gray-600">Cargando usuarios...</p>
        </div>

        <!-- Tabla de usuarios -->
        <div v-else-if="usuarios.length > 0" class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">DNI</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombres</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Apellidos</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha Nac.</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Género</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ciudad</th>
                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="usuario in usuarios" :key="usuario._id" class="hover:bg-gray-50 transition">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ usuario.dni }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{{ usuario.nombres }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{{ usuario.apellidos }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{{ formatearFecha(usuario.fechaNacimiento) }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  <span class="capitalize">{{ usuario.genero }}</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{{ usuario.ciudad }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    @click="abrirModalEditar(usuario)"
                    class="text-blue-600 hover:text-blue-900 mr-4"
                    title="Editar"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    @click="confirmarEliminar(usuario)"
                    class="text-red-600 hover:text-red-900"
                    title="Eliminar"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Sin registros -->
        <div v-else class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">No hay usuarios registrados</h3>
          <p class="mt-1 text-sm text-gray-500">Comienza creando un nuevo usuario.</p>
        </div>
      </div>
    </div>

    <!-- Modal de Confirmación de Eliminación -->
    <div 
      v-if="modalEliminar" 
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="cerrarModalEliminar"
    >
      <div class="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <div class="text-center">
          <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <svg class="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">¿Eliminar usuario?</h3>
          <p class="text-sm text-gray-500 mb-6">
            ¿Estás seguro de que deseas eliminar a <strong>{{ usuarioAEliminar?.nombres }} {{ usuarioAEliminar?.apellidos }}</strong>? Esta acción no se puede deshacer.
          </p>
          <div class="flex gap-3">
            <button
              @click="cerrarModalEliminar"
              class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg transition"
            >
              Cancelar
            </button>
            <button
              @click="eliminarUsuario"
              :disabled="eliminando"
              class="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition disabled:bg-gray-400"
            >
              {{ eliminando ? 'Eliminando...' : 'Eliminar' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de Formulario (Crear/Editar) -->
    <div 
      v-if="modalFormulario" 
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto"
      @click.self="cerrarModalFormulario"
    >
      <div class="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl my-8">
        <h3 class="text-2xl font-bold text-gray-900 mb-6">
          {{ modoEdicion ? 'Editar Usuario' : 'Nuevo Usuario' }}
        </h3>

        <form @submit.prevent="guardarUsuario" class="space-y-4">
          <!-- DNI -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              DNI / Cédula <span class="text-red-500">*</span>
            </label>
            <input
              type="text"
              v-model="formulario.dni"
              :disabled="modoEdicion"
              maxlength="10"
              placeholder="1234567890"
              :class="[
                'w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent',
                errores.dni ? 'border-red-500' : 'border-gray-300',
                modoEdicion ? 'bg-gray-100 cursor-not-allowed' : ''
              ]"
            />
            <p v-if="errores.dni" class="mt-1 text-sm text-red-600">{{ errores.dni }}</p>
          </div>

          <!-- Nombres -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Nombres <span class="text-red-500">*</span>
            </label>
            <input
              type="text"
              v-model="formulario.nombres"
              placeholder="Juan Carlos"
              :class="[
                'w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent',
                errores.nombres ? 'border-red-500' : 'border-gray-300'
              ]"
            />
            <p v-if="errores.nombres" class="mt-1 text-sm text-red-600">{{ errores.nombres }}</p>
          </div>

          <!-- Apellidos -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Apellidos <span class="text-red-500">*</span>
            </label>
            <input
              type="text"
              v-model="formulario.apellidos"
              placeholder="Pérez González"
              :class="[
                'w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent',
                errores.apellidos ? 'border-red-500' : 'border-gray-300'
              ]"
            />
            <p v-if="errores.apellidos" class="mt-1 text-sm text-red-600">{{ errores.apellidos }}</p>
          </div>

          <!-- Fecha de Nacimiento -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Fecha de Nacimiento <span class="text-red-500">*</span>
            </label>
            <input
              type="date"
              v-model="formulario.fechaNacimiento"
              :max="maxDate"
              :class="[
                'w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent',
                errores.fechaNacimiento ? 'border-red-500' : 'border-gray-300'
              ]"
            />
            <p v-if="errores.fechaNacimiento" class="mt-1 text-sm text-red-600">{{ errores.fechaNacimiento }}</p>
          </div>

          <!-- Género -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Género <span class="text-red-500">*</span>
            </label>
            <div class="flex gap-4">
              <label class="flex items-center cursor-pointer">
                <input type="radio" v-model="formulario.genero" value="masculino" class="w-4 h-4 text-blue-600" />
                <span class="ml-2 text-gray-700">Masculino</span>
              </label>
              <label class="flex items-center cursor-pointer">
                <input type="radio" v-model="formulario.genero" value="femenino" class="w-4 h-4 text-blue-600" />
                <span class="ml-2 text-gray-700">Femenino</span>
              </label>
              <label class="flex items-center cursor-pointer">
                <input type="radio" v-model="formulario.genero" value="otro" class="w-4 h-4 text-blue-600" />
                <span class="ml-2 text-gray-700">Otro</span>
              </label>
            </div>
            <p v-if="errores.genero" class="mt-1 text-sm text-red-600">{{ errores.genero }}</p>
          </div>

          <!-- Ciudad -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Ciudad <span class="text-red-500">*</span>
            </label>
            <select
              v-model="formulario.ciudad"
              :class="[
                'w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent',
                errores.ciudad ? 'border-red-500' : 'border-gray-300'
              ]"
            >
              <option value="">Selecciona una ciudad</option>
              <option v-for="ciudad in ciudades" :key="ciudad" :value="ciudad">{{ ciudad }}</option>
            </select>
            <p v-if="errores.ciudad" class="mt-1 text-sm text-red-600">{{ errores.ciudad }}</p>
          </div>

          <!-- Botones -->
          <div class="flex gap-3 pt-4">
            <button
              type="button"
              @click="cerrarModalFormulario"
              class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              :disabled="guardando"
              class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition disabled:bg-gray-400"
            >
              {{ guardando ? 'Guardando...' : (modoEdicion ? 'Actualizar' : 'Crear') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';

const usuarios = ref([]);
const cargando = ref(false);
const mensaje = ref(null);
const modalEliminar = ref(false);
const modalFormulario = ref(false);
const modoEdicion = ref(false);
const usuarioAEliminar = ref(null);
const eliminando = ref(false);
const guardando = ref(false);

const formulario = ref({
  dni: '',
  nombres: '',
  apellidos: '',
  fechaNacimiento: '',
  genero: '',
  ciudad: ''
});

const errores = ref({});

const ciudades = [
  'Guayaquil', 'Quito', 'Cuenca', 'Santo Domingo', 'Machala',
  'Durán', 'Manta', 'Portoviejo', 'Loja', 'Ambato',
  'Esmeraldas', 'Quevedo', 'Riobamba', 'Milagro', 'Ibarra'
];

const maxDate = computed(() => new Date().toISOString().split('T')[0]);

const API_URL = 'http://localhost:3000/api/usuarios';

// Obtener usuarios
const obtenerUsuarios = async () => {
  cargando.value = true;
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    usuarios.value = data.data || [];
  } catch (error) {
    mostrarMensaje('Error al cargar los usuarios', 'error');
  } finally {
    cargando.value = false;
  }
};

// Formatear fecha
const formatearFecha = (fecha) => {
  return new Date(fecha).toLocaleDateString('es-EC', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
};

// Mostrar mensaje
const mostrarMensaje = (texto, tipo = 'success') => {
  mensaje.value = { texto, tipo };
  setTimeout(() => {
    mensaje.value = null;
  }, 5000);
};

// Modales
const abrirModalCrear = () => {
  modoEdicion.value = false;
  formulario.value = {
    dni: '',
    nombres: '',
    apellidos: '',
    fechaNacimiento: '',
    genero: '',
    ciudad: ''
  };
  errores.value = {};
  modalFormulario.value = true;
};

const abrirModalEditar = (usuario) => {
  modoEdicion.value = true;
  formulario.value = {
    _id: usuario._id,
    dni: usuario.dni,
    nombres: usuario.nombres,
    apellidos: usuario.apellidos,
    fechaNacimiento: usuario.fechaNacimiento.split('T')[0],
    genero: usuario.genero,
    ciudad: usuario.ciudad
  };
  errores.value = {};
  modalFormulario.value = true;
};

const cerrarModalFormulario = () => {
  modalFormulario.value = false;
  errores.value = {};
};

const confirmarEliminar = (usuario) => {
  usuarioAEliminar.value = usuario;
  modalEliminar.value = true;
};

const cerrarModalEliminar = () => {
  modalEliminar.value = false;
  usuarioAEliminar.value = null;
};

// Validar formulario
const validarFormulario = () => {
  const newErrors = {};

  if (!formulario.value.dni) {
    newErrors.dni = 'El DNI es requerido';
  } else if (!/^\d{10}$/.test(formulario.value.dni)) {
    newErrors.dni = 'El DNI debe tener 10 dígitos';
  }

  if (!formulario.value.nombres.trim()) {
    newErrors.nombres = 'Los nombres son requeridos';
  }

  if (!formulario.value.apellidos.trim()) {
    newErrors.apellidos = 'Los apellidos son requeridos';
  }

  if (!formulario.value.fechaNacimiento) {
    newErrors.fechaNacimiento = 'La fecha es requerida';
  }

  if (!formulario.value.genero) {
    newErrors.genero = 'El género es requerido';
  }

  if (!formulario.value.ciudad) {
    newErrors.ciudad = 'La ciudad es requerida';
  }

  errores.value = newErrors;
  return Object.keys(newErrors).length === 0;
};

// Guardar usuario
const guardarUsuario = async () => {
  if (!validarFormulario()) return;

  guardando.value = true;
  try {
    const url = modoEdicion.value ? `${API_URL}/${formulario.value._id}` : API_URL;
    const method = modoEdicion.value ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formulario.value)
    });

    if (!response.ok) throw new Error('Error al guardar');

    mostrarMensaje(
      modoEdicion.value ? 'Usuario actualizado exitosamente' : 'Usuario creado exitosamente',
      'success'
    );
    cerrarModalFormulario();
    obtenerUsuarios();
  } catch (error) {
    mostrarMensaje('Error al guardar el usuario', 'error');
  } finally {
    guardando.value = false;
  }
};

// Eliminar usuario
const eliminarUsuario = async () => {
  eliminando.value = true;
  try {
    const response = await fetch(`${API_URL}/${usuarioAEliminar.value._id}`, {
      method: 'DELETE'
    });

    if (!response.ok) throw new Error('Error al eliminar');

    mostrarMensaje('Usuario eliminado exitosamente', 'success');
    cerrarModalEliminar();
    obtenerUsuarios();
  } catch (error) {
    mostrarMensaje('Error al eliminar el usuario', 'error');
  } finally {
    eliminando.value = false;
  }
};

onMounted(() => {
  obtenerUsuarios();
});
</script>