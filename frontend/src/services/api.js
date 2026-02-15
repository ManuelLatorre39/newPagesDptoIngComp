import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Obtiene los datos JSON de una materia.
 * Usa cache-busting con timestamp para evitar datos obsoletos.
 * @param {string} subjectId - ID de la materia (ej: 'so', 'ayodc1')
 * @returns {Promise<Object>} Datos de la materia
 */
export async function fetchSubject(subjectId) {
  try {
    const response = await api.get(`/${subjectId}`, {
      params: { t: Date.now() },
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error(`La materia "${subjectId}" no fue encontrada.`);
    }
    throw new Error(error.response?.data?.error || 'Error al cargar los datos.');
  }
}

/**
 * Guarda (sobrescribe) los datos JSON de una materia.
 * @param {string} subjectId - ID de la materia
 * @param {Object} data - Objeto JSON completo de la materia
 * @param {string} password - Contraseña de admin
 * @returns {Promise<Object>} Respuesta del servidor
 */
export async function saveSubject(subjectId, data, password) {
  try {
    const response = await api.post(`/${subjectId}`, data, {
      headers: { 'x-admin-password': password },
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error('Contraseña incorrecta.');
    }
    throw new Error(error.response?.data?.error || 'Error al guardar los datos.');
  }
}

/**
 * Sube un archivo al backend.
 * @param {string} subjectId - ID de la materia
 * @param {File} file - Archivo a subir
 * @param {string} password - Contraseña de admin
 * @returns {Promise<Object>} { url, filename, size }
 */
export async function uploadFile(subjectId, file, password) {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post(`/${subjectId}/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'x-admin-password': password,
      },
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error('Contraseña incorrecta.');
    }
    throw new Error(error.response?.data?.error || 'Error al subir el archivo.');
  }
}

/**
 * Elimina un archivo del backend.
 * @param {string} subjectId - ID de la materia
 * @param {string} filename - Nombre del archivo
 * @param {string} password - Contraseña de admin
 * @returns {Promise<Object>} Respuesta del servidor
 */
export async function deleteFile(subjectId, filename, password) {
  try {
    const response = await api.delete(`/${subjectId}/file/${filename}`, {
      headers: { 'x-admin-password': password },
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error('Contraseña incorrecta.');
    }
    throw new Error(error.response?.data?.error || 'Error al eliminar el archivo.');
  }
}

/**
 * Verifica si la contraseña de admin es válida.
 * @param {string} password - Contraseña a verificar
 * @returns {Promise<boolean>}
 */
export async function verifyPassword(password) {
  try {
    await api.get('/auth/verify', {
      headers: { 'x-admin-password': password },
    });
    return true;
  } catch {
    return false;
  }
}
