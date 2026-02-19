require("dotenv").config();
const app = require("./app");
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`API funcionando en http://localhost:${PORT}`);
    // URLs de comprobación rápida
  console.log(`Health Check: http://localhost:${PORT}/api/health`);
  console.log(`Personajes:   http://localhost:${PORT}/api/personajes`);
  console.log(`Lugares:      http://localhost:${PORT}/api/lugares`);
  
  // Ejemplo de búsqueda y filtro
  console.log(`Buscador:     http://localhost:${PORT}/api/personajes/buscar/aragorn`);
  console.log(`Filtro raza:  http://localhost:${PORT}/api/personajes/raza/elfo`);
});
