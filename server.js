const express = require('express');
const scrapeRoutes = require('./routes/scrapeRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api', scrapeRoutes);

app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:3000`);
    console.log(`📡 Endpoint disponible: POST http://localhost:3000/api/scrape`);
});