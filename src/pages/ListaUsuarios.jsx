import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle2, Edit2, Trash2, Plus, X } from 'lucide-react';

export default function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [modalFormulario, setModalFormulario] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [usuarioAEliminar, setUsuarioAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);
  const [guardando, setGuardando] = useState(false);

  const [formulario, setFormulario] = useState({
    dni: '',
    nombres: '',
    apellidos: '',
    fechaNacimiento: '',
    genero: '',
    ciudad: ''
  });

  const [errores, setErrores] = useState({});

  const ciudades = [
    'Guayaquil', 'Quito', 'Cuenca', 'Santo Domingo', 'Machala',
    'Durán', 'Manta', 'Portoviejo', 'Loja', 'Ambato',
    'Esmeraldas', 'Quevedo', 'Riobamba', 'Milagro', 'Ibarra'
  ];

  const API_URL = 'http://localhost:3000/api/usuarios';

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  const obtenerUsuarios = async () => {
    setCargando(true);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setUsuarios(data.data || []);
    } catch (error) {
      mostrarMensaje('Error al cargar los usuarios', 'error');
    } finally {
      setCargando(false);
    }
  };

  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString('es-EC', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  const mostrarMensaje = (texto, tipo = 'success') => {
    setMensaje({ texto, tipo });
    setTimeout(() => setMensaje(null), 5000);
  };

  const abrirModalCrear = () => {
    setModoEdicion(false);
    setFormulario({
      dni: '',
      nombres: '',
      apellidos: '',
      fechaNacimiento: '',
      genero: '',
      ciudad: ''
    });
    setErrores({});
    setModalFormulario(true);
  };

  const abrirModalEditar = (usuario) => {
    setModoEdicion(true);
    setFormulario({
      _id: usuario._id,
      dni: usuario.dni,
      nombres: usuario.nombres,
      apellidos: usuario.apellidos,
      fechaNacimiento: usuario.fechaNacimiento.split('T')[0],
      genero: usuario.genero,
      ciudad: usuario.ciudad
    });
    setErrores({});
    setModalFormulario(true);
  };

  const cerrarModalFormulario = () => {
    setModalFormulario(false);
    setErrores({});
  };

  const confirmarEliminar = (usuario) => {
    setUsuarioAEliminar(usuario);
    setModalEliminar(true);
  };

  const cerrarModalEliminar = () => {
    setModalEliminar(false);
    setUsuarioAEliminar(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario(prev => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores(prev => {
        const nuevosErrores = { ...prev };
        delete nuevosErrores[name];
        return nuevosErrores;
      });
    }
  };

  const validarFormulario = () => {
    const newErrors = {};

    if (!formulario.dni) {
      newErrors.dni = 'El DNI es requerido';
    } else if (!/^\d{10}$/.test(formulario.dni)) {
      newErrors.dni = 'El DNI debe tener 10 dígitos';
    }

    if (!formulario.nombres.trim()) {
      newErrors.nombres = 'Los nombres son requeridos';
    }

    if (!formulario.apellidos.trim()) {
      newErrors.apellidos = 'Los apellidos son requeridos';
    }

    if (!formulario.fechaNacimiento) {
      newErrors.fechaNacimiento = 'La fecha es requerida';
    }

    if (!formulario.genero) {
      newErrors.genero = 'El género es requerido';
    }

    if (!formulario.ciudad) {
      newErrors.ciudad = 'La ciudad es requerida';
    }

    setErrores(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const guardarUsuario = async (e) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    setGuardando(true);
    try {
      const url = modoEdicion ? `${API_URL}/${formulario._id}` : API_URL;
      const method = modoEdicion ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formulario)
      });

      if (!response.ok) throw new Error('Error al guardar');

      mostrarMensaje(
        modoEdicion ? 'Usuario actualizado exitosamente' : 'Usuario creado exitosamente',
        'success'
      );
      cerrarModalFormulario();
      obtenerUsuarios();
    } catch (error) {
      mostrarMensaje('Error al guardar el usuario', 'error');
    } finally {
      setGuardando(false);
    }
  };

  const eliminarUsuario = async () => {
    setEliminando(true);
    try {
      const response = await fetch(`${API_URL}/${usuarioAEliminar._id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Error al eliminar');

      mostrarMensaje('Usuario eliminado exitosamente', 'success');
      cerrarModalEliminar();
      obtenerUsuarios();
    } catch (error) {
      mostrarMensaje('Error al eliminar el usuario', 'error');
    } finally {
      setEliminando(false);
    }
  };

  const maxDate = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Lista de Usuarios</h2>
              <p className="mt-2 text-gray-600">Total: {usuarios.length} usuarios registrados</p>
            </div>
            <button
              onClick={abrirModalCrear}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Nuevo Usuario
            </button>
          </div>

          {/* Mensaje */}
          {mensaje && (
            <div className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
              mensaje.tipo === 'success' 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-red-50 border border-red-200'
            }`}>
              {mensaje.tipo === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              )}
              <p className={mensaje.tipo === 'success' ? 'text-green-800' : 'text-red-800'}>
                {mensaje.texto}
              </p>
            </div>
          )}

          {/* Loading */}
          {cargando ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Cargando usuarios...</p>
            </div>
          ) : usuarios.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">DNI</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombres</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Apellidos</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha Nac.</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Género</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ciudad</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {usuarios.map(usuario => (
                    <tr key={usuario._id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{usuario.dni}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{usuario.nombres}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{usuario.apellidos}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{formatearFecha(usuario.fechaNacimiento)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 capitalize">{usuario.genero}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{usuario.ciudad}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => abrirModalEditar(usuario)}
                          className="text-blue-600 hover:text-blue-900 mr-4"
                          title="Editar"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => confirmarEliminar(usuario)}
                          className="text-red-600 hover:text-red-900"
                          title="Eliminar"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No hay usuarios registrados</h3>
              <p className="mt-1 text-sm text-gray-500">Comienza creando un nuevo usuario.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal Eliminar */}
      {modalEliminar && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={cerrarModalEliminar}>
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">¿Eliminar usuario?</h3>
              <p className="text-sm text-gray-500 mb-6">
                ¿Estás seguro de que deseas eliminar a <strong>{usuarioAEliminar?.nombres} {usuarioAEliminar?.apellidos}</strong>? Esta acción no se puede deshacer.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={cerrarModalEliminar}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg transition"
                >
                  Cancelar
                </button>
                <button
                  onClick={eliminarUsuario}
                  disabled={eliminando}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition disabled:bg-gray-400"
                >
                  {eliminando ? 'Eliminando...' : 'Eliminar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Formulario */}
      {modalFormulario && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto" onClick={cerrarModalFormulario}>
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl my-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                {modoEdicion ? 'Editar Usuario' : 'Nuevo Usuario'}
              </h3>
              <button onClick={cerrarModalFormulario} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  DNI / Cédula <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="dni"
                  value={formulario.dni}
                  onChange={handleChange}
                  disabled={modoEdicion}
                  maxLength="10"
                  placeholder="1234567890"
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errores.dni ? 'border-red-500' : 'border-gray-300'
                  } ${modoEdicion ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                />
                {errores.dni && <p className="mt-1 text-sm text-red-600">{errores.dni}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombres <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nombres"
                  value={formulario.nombres}
                  onChange={handleChange}
                  placeholder="Juan Carlos"
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errores.nombres ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errores.nombres && <p className="mt-1 text-sm text-red-600">{errores.nombres}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Apellidos <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="apellidos"
                  value={formulario.apellidos}
                  onChange={handleChange}
                  placeholder="Pérez González"
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errores.apellidos ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errores.apellidos && <p className="mt-1 text-sm text-red-600">{errores.apellidos}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha de Nacimiento <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="fechaNacimiento"
                  value={formulario.fechaNacimiento}
                  onChange={handleChange}
                  max={maxDate}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errores.fechaNacimiento ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errores.fechaNacimiento && <p className="mt-1 text-sm text-red-600">{errores.fechaNacimiento}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Género <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="genero"
                      value="masculino"
                      checked={formulario.genero === 'masculino'}
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-2 text-gray-700">Masculino</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="genero"
                      value="femenino"
                      checked={formulario.genero === 'femenino'}
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-2 text-gray-700">Femenino</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="genero"
                      value="otro"
                      checked={formulario.genero === 'otro'}
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-2 text-gray-700">Otro</span>
                  </label>
                </div>
                {errores.genero && <p className="mt-1 text-sm text-red-600">{errores.genero}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ciudad <span className="text-red-500">*</span>
                </label>
                <select
                  name="ciudad"
                  value={formulario.ciudad}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errores.ciudad ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Selecciona una ciudad</option>
                  {ciudades.map(ciudad => (
                    <option key={ciudad} value={ciudad}>{ciudad}</option>
                  ))}
                </select>
                {errores.ciudad && <p className="mt-1 text-sm text-red-600">{errores.ciudad}</p>}
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={cerrarModalFormulario}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg transition"
                >
                  Cancelar
                </button>
                <button
                  onClick={guardarUsuario}
                  disabled={guardando}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition disabled:bg-gray-400"
                >
                  {guardando ? 'Guardando...' : (modoEdicion ? 'Actualizar' : 'Crear')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}