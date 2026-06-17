import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import personasRouter from './routes/personas.routes.js';
import { openApiSpec } from './docs/openapi.js';
import { checkDatabaseConnection } from './config/database.js';

const app = express();

// Middlewares globales
app.use(helmet({ contentSecurityPolicy: false })); // Desactivamos CSP estricto para desarrollo local
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Servir archivos estáticos del frontend (index.html, styles.css, app.js)
app.use(express.static('public'));

// Ruta de diagnóstico (Health Check)
app.get('/health', async (req, res) => {
  try {
    await checkDatabaseConnection();
    res.json({
      status: 'ok',
      database: 'connected',
      service: 'lab-crud-personas-mysql',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      message: error.message
    });
  }
});

// Enlazar las rutas del CRUD y de Swagger
app.use('/api/personas', personasRouter);
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

// Manejador global de errores (captura cualquier error no controlado)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Error interno del servidor',
    message: err.message
  });
});

export default app;