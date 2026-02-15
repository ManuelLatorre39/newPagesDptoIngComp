import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { readFile, writeFile, mkdir, unlink, access } from 'fs/promises';
import { join, dirname, extname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware global ──────────────────────────────────────────────
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Servir archivos estáticos desde /public
app.use(express.static(join(__dirname, 'public')));

// ─── Middleware de autenticación ────────────────────────────────────
function authMiddleware(req, res, next) {
  const password = req.headers['x-admin-password'];
  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'No autorizado. Contraseña inválida.' });
  }
  next();
}

// ─── Configuración de Multer ────────────────────────────────────────
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const subjectId = req.params.subjectId;
    const dir = join(__dirname, 'public', 'files', subjectId);
    try {
      await mkdir(dir, { recursive: true });
      cb(null, dir);
    } catch (err) {
      cb(err);
    }
  },
  filename: (req, file, cb) => {
    // Mantener nombre original, sanitizado
    const sanitized = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, sanitized);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB max
  fileFilter: (req, file, cb) => {
    const allowed = [
      '.pdf', '.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg',
      '.mp4', '.webm', '.ogg', '.tar', '.gz', '.zip', '.c', '.h',
      '.txt', '.md', '.doc', '.docx', '.ppt', '.pptx',
    ];
    const ext = extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`Tipo de archivo no permitido: ${ext}`));
    }
  },
});

// ─── Helpers ────────────────────────────────────────────────────────
const DATA_DIR = join(__dirname, 'public', 'data');

async function ensureDataDir() {
  try {
    await mkdir(DATA_DIR, { recursive: true });
  } catch {
    // ya existe
  }
}

async function readSubjectJSON(subjectId) {
  const filePath = join(DATA_DIR, `${subjectId}.json`);
  const content = await readFile(filePath, 'utf-8');
  return JSON.parse(content);
}

async function writeSubjectJSON(subjectId, data) {
  await ensureDataDir();
  const filePath = join(DATA_DIR, `${subjectId}.json`);
  await writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// ─── Rutas API ──────────────────────────────────────────────────────

// GET /api/:subjectId -> leer JSON de la materia
app.get('/api/:subjectId', async (req, res) => {
  try {
    const data = await readSubjectJSON(req.params.subjectId);
    res.json(data);
  } catch (err) {
    if (err.code === 'ENOENT') {
      return res.status(404).json({ error: `Materia "${req.params.subjectId}" no encontrada.` });
    }
    console.error('Error leyendo JSON:', err);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});

// POST /api/:subjectId -> sobrescribir JSON de la materia
app.post('/api/:subjectId', authMiddleware, async (req, res) => {
  try {
    const data = req.body;
    if (!data || typeof data !== 'object') {
      return res.status(400).json({ error: 'El cuerpo debe ser un objeto JSON válido.' });
    }
    await writeSubjectJSON(req.params.subjectId, data);
    res.json({ message: 'Datos guardados correctamente.', subjectId: req.params.subjectId });
  } catch (err) {
    console.error('Error escribiendo JSON:', err);
    res.status(500).json({ error: 'Error al guardar los datos.' });
  }
});

// POST /api/:subjectId/upload -> subir archivo
app.post('/api/:subjectId/upload', authMiddleware, upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No se recibió ningún archivo.' });
    }
    const url = `/files/${req.params.subjectId}/${req.file.filename}`;
    res.json({
      message: 'Archivo subido correctamente.',
      url,
      filename: req.file.filename,
      size: req.file.size,
    });
  } catch (err) {
    console.error('Error subiendo archivo:', err);
    res.status(500).json({ error: 'Error al subir el archivo.' });
  }
});

// DELETE /api/:subjectId/file/:filename -> eliminar archivo
app.delete('/api/:subjectId/file/:filename', authMiddleware, async (req, res) => {
  try {
    const { subjectId, filename } = req.params;
    const filePath = join(__dirname, 'public', 'files', subjectId, filename);

    await access(filePath);
    await unlink(filePath);
    res.json({ message: `Archivo "${filename}" eliminado correctamente.` });
  } catch (err) {
    if (err.code === 'ENOENT') {
      return res.status(404).json({ error: 'Archivo no encontrado.' });
    }
    console.error('Error eliminando archivo:', err);
    res.status(500).json({ error: 'Error al eliminar el archivo.' });
  }
});

// GET /api/auth/verify -> verificar contraseña admin
app.get('/api/auth/verify', authMiddleware, (req, res) => {
  res.json({ message: 'Autenticación válida.' });
});

// ─── Manejo de errores de Multer ────────────────────────────────────
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'El archivo excede el tamaño máximo de 50MB.' });
    }
    return res.status(400).json({ error: `Error de upload: ${err.message}` });
  }
  if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});

// ─── Iniciar servidor ───────────────────────────────────────────────
await ensureDataDir();

app.listen(PORT, () => {
  console.log(`✓ Backend escuchando en http://localhost:${PORT}`);
  console.log(`✓ Archivos estáticos en /public`);
  console.log(`✓ Datos en /public/data`);
});
