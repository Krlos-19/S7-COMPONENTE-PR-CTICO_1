<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl mx-auto">
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-gray-900">Formulario de Registro</h2>
          <p class="mt-2 text-gray-600">Complete todos los campos requeridos</p>
        </div>

        <!-- Mensaje de estado -->
        <div 
          v-if="submitStatus" 
          :class="[
            'mb-6 p-4 rounded-lg flex items-start gap-3',
            submitStatus.type === 'success' 
              ? 'bg-green-50 border border-green-200' 
              : 'bg-red-50 border border-red-200'
          ]"
        >
          <svg 
            v-if="submitStatus.type === 'success'"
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
          <p :class="submitStatus.type === 'success' ? 'text-green-800' : 'text-red-800'">
            {{ submitStatus.message }}
          </p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- DNI -->
          <div>
            <label for="dni" class="block text-sm font-medium text-gray-700 mb-2">
              DNI / Cédula <span class="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="dni"
              v-model="formData.dni"
              @input="handleDNIInput"
              maxlength="10"
              placeholder="1234567890"
              :class="[
                'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition',
                errors.dni ? 'border-red-500' : 'border-gray-300'
              ]"
            />
            <p v-if="errors.dni" class="mt-1 text-sm text-red-600 flex items-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {{ errors.dni }}
            </p>
          </div>

          <!-- Nombres -->
          <div>
            <label for="nombres" class="block text-sm font-medium text-gray-700 mb-2">
              Nombres <span class="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="nombres"
              v-model="formData.nombres"
              @input="clearError('nombres')"
              placeholder="Juan Carlos"
              :class="[
                'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition',
                errors.nombres ? 'border-red-500' : 'border-gray-300'
              ]"
            />
            <p v-if="errors.nombres" class="mt-1 text-sm text-red-600 flex items-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {{ errors.nombres }}
            </p>
          </div>

          <!-- Apellidos -->
          <div>
            <label for="apellidos" class="block text-sm font-medium text-gray-700 mb-2">
              Apellidos <span class="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="apellidos"
              v-model="formData.apellidos"
              @input="clearError('apellidos')"
              placeholder="Pérez González"
              :class="[
                'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition',
                errors.apellidos ? 'border-red-500' : 'border-gray-300'
              ]"
            />
            <p v-if="errors.apellidos" class="mt-1 text-sm text-red-600 flex items-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {{ errors.apellidos }}
            </p>
          </div>

          <!-- Fecha de Nacimiento -->
          <div>
            <label for="fechaNacimiento" class="block text-sm font-medium text-gray-700 mb-2">
              Fecha de Nacimiento <span class="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="fechaNacimiento"
              v-model="formData.fechaNacimiento"
              @input="clearError('fechaNacimiento')"
              :max="maxDate"
              :class="[
                'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition',
                errors.fechaNacimiento ? 'border-red-500' : 'border-gray-300'
              ]"
            />
            <p v-if="errors.fechaNacimiento" class="mt-1 text-sm text-red-600 flex items-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {{ errors.fechaNacimiento }}
            </p>
          </div>

          <!-- Género -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">
              Género <span class="text-red-500">*</span>
            </label>
            <div class="space-y-3">
              <label class="flex items-center cursor-pointer">
                <input
                  type="radio"
                  v-model="formData.genero"
                  value="masculino"
                  @change="clearError('genero')"
                  class="w-4 h-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span class="ml-3 text-gray-700">Masculino</span>
              </label>
              <label class="flex items-center cursor-pointer">
                <input
                  type="radio"
                  v-model="formData.genero"
                  value="femenino"
                  @change="clearError('genero')"
                  class="w-4 h-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span class="ml-3 text-gray-700">Femenino</span>
              </label>
              <label class="flex items-center cursor-pointer">
                <input
                  type="radio"
                  v-model="formData.genero"
                  value="otro"
                  @change="clearError('genero')"
                  class="w-4 h-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span class="ml-3 text-gray-700">Otro</span>
              </label>
            </div>
            <p v-if="errors.genero" class="mt-2 text-sm text-red-600 flex items-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {{ errors.genero }}
            </p>
          </div>

          <!-- Ciudad -->
          <div>
            <label for="ciudad" class="block text-sm font-medium text-gray-700 mb-2">
              Ciudad <span class="text-red-500">*</span>
            </label>
            <select
              id="ciudad"
              v-model="formData.ciudad"
              @change="clearError('ciudad')"
              :class="[
                'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition',
                errors.ciudad ? 'border-red-500' : 'border-gray-300'
              ]"
            >
              <option value="">Selecciona una ciudad</option>
              <option v-for="ciudad in ciudades" :key="ciudad" :value="ciudad">
                {{ ciudad }}
              </option>
            </select>
            <p v-if="errors.ciudad" class="mt-1 text-sm text-red-600 flex items-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {{ errors.ciudad }}
            </p>
          </div>

          <!-- Botón Submit -->
          <button
            type="submit"
            :disabled="isSubmitting"
            class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {{ isSubmitting ? 'Guardando...' : 'Registrar' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const formData = ref({
  dni: '',
  nombres: '',
  apellidos: '',
  fechaNacimiento: '',
  genero: '',
  ciudad: ''
});

const errors = ref({});
const submitStatus = ref(null);
const isSubmitting = ref(false);

const ciudades = [
  'Guayaquil',
  'Quito',
  'Cuenca',
  'Santo Domingo',
  'Machala',
  'Durán',
  'Manta',
  'Portoviejo',
  'Loja',
  'Ambato',
  'Esmeraldas',
  'Quevedo',
  'Riobamba',
  'Milagro',
  'Ibarra'
];

const maxDate = computed(() => {
  return new Date().toISOString().split('T')[0];
});

const handleDNIInput = (e) => {
  const value = e.target.value;
  if (value.length <= 10) {
    formData.value.dni = value;
  }
  clearError('dni');
};

const clearError = (field) => {
  if (errors.value[field]) {
    delete errors.value[field];
  }
};

const validateForm = () => {
  const newErrors = {};

  // Validar DNI
  if (!formData.value.dni) {
    newErrors.dni = 'El DNI es requerido';
  } else if (!/^\d{10}$/.test(formData.value.dni)) {
    newErrors.dni = 'El DNI debe tener exactamente 10 dígitos';
  }

  // Validar nombres
  if (!formData.value.nombres.trim()) {
    newErrors.nombres = 'Los nombres son requeridos';
  } else if (formData.value.nombres.trim().length < 2) {
    newErrors.nombres = 'Los nombres deben tener al menos 2 caracteres';
  } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(formData.value.nombres)) {
    newErrors.nombres = 'Los nombres solo pueden contener letras';
  }

  // Validar apellidos
  if (!formData.value.apellidos.trim()) {
    newErrors.apellidos = 'Los apellidos son requeridos';
  } else if (formData.value.apellidos.trim().length < 2) {
    newErrors.apellidos = 'Los apellidos deben tener al menos 2 caracteres';
  } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(formData.value.apellidos)) {
    newErrors.apellidos = 'Los apellidos solo pueden contener letras';
  }

  // Validar fecha de nacimiento
  if (!formData.value.fechaNacimiento) {
    newErrors.fechaNacimiento = 'La fecha de nacimiento es requerida';
  } else {
    const fechaNac = new Date(formData.value.fechaNacimiento);
    const hoy = new Date();
    const edad = hoy.getFullYear() - fechaNac.getFullYear();
    
    if (fechaNac > hoy) {
      newErrors.fechaNacimiento = 'La fecha no puede ser futura';
    } else if (edad > 120) {
      newErrors.fechaNacimiento = 'Fecha de nacimiento inválida';
    } else if (edad < 18) {
      newErrors.fechaNacimiento = 'Debes ser mayor de 18 años';
    }
  }

  // Validar género
  if (!formData.value.genero) {
    newErrors.genero = 'Debes seleccionar un género';
  }

  // Validar ciudad
  if (!formData.value.ciudad) {
    newErrors.ciudad = 'Debes seleccionar una ciudad';
  }

  errors.value = newErrors;
  return Object.keys(newErrors).length === 0;
};

const handleSubmit = async () => {
  if (!validateForm()) {
    submitStatus.value = { 
      type: 'error', 
      message: 'Por favor corrige los errores en el formulario' 
    };
    return;
  }

  isSubmitting.value = true;
  submitStatus.value = null;

  try {
    const response = await fetch('http://localhost:3000/api/usuarios', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData.value)
    });

    if (!response.ok) {
      throw new Error('Error al guardar los datos');
    }

    const data = await response.json();
    
    submitStatus.value = { 
      type: 'success', 
      message: '¡Registro guardado exitosamente!' 
    };
    
    // Limpiar formulario
    formData.value = {
      dni: '',
      nombres: '',
      apellidos: '',
      fechaNacimiento: '',
      genero: '',
      ciudad: ''
    };
    
  } catch (error) {
    submitStatus.value = { 
      type: 'error', 
      message: 'Error al conectar con el servidor. Asegúrate de que tu API esté corriendo.' 
    };
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
/* Estilos adicionales si son necesarios */
</style>