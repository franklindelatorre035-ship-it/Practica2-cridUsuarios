import { z } from 'zod';

// Valida que la cédula sea una cadena de texto de exactamente 10 dígitos numéricos
const cedulaSchema = z
  .string()
  .regex(/^\d{10}$/, 'La cédula debe tener exactamente 10 dígitos');

// Esquema para validar textos obligatorios con un mínimo de 2 caracteres
const textoSchema = z
  .string()
  .trim()
  .min(2, 'Debe tener al menos 2 caracteres');

// Esquema obligatorio para CREAR una persona (POST)
export const createPersonaSchema = z.object({
  cedula: cedulaSchema,
  apellidos: textoSchema.max(80),
  nombres: textoSchema.max(80),
  fechaNacimiento: z.string().date('La fecha debe tener formato YYYY-MM-DD'),
  direccion: z.string().trim().min(5).max(150),
  ciudad: textoSchema.max(80)
});

// Esquema para ACTUALIZAR una persona (PATCH) - Todos los campos se vuelven opcionales
export const updatePersonaSchema = z.object({
  apellidos: textoSchema.max(80).optional(),
  nombres: textoSchema.max(80).optional(),
  fechaNacimiento: z.string().date('La fecha debe tener formato YYYY-MM-DD').optional(),
  direccion: z.string().trim().min(5).max(150).optional(),
  ciudad: textoSchema.max(80).optional()
}).refine((data) => Object.keys(data).length > 0, {
  // Bloquea peticiones de actualización vacías como "{}"
  message: 'Debe enviar al menos un campo para actualizar'
});