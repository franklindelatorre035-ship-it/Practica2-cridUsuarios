import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n🚀 ===================================================`);
  console.log(`   Servidor web ejecutándose en: http://localhost:${PORT}`);
  console.log(`   Documentación de la API en:   http://localhost:${PORT}/docs`);
  console.log(`   =================================================== 🚀\n`);
});