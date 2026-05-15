const cheerio = require('cheerio');

const extractData = (html, url) => {
    const $ = cheerio.load(html);
    
    // EXTRAEMOS 6 DATOS como solicitaste
    const datos = {
        // Dato 1: Título de la página
        tituloPagina: $('title').text().trim() || 'No encontrado',
        
        // Dato 2: Descripción (meta description)
        descripcion: $('meta[name="description"]').attr('content') || 'No encontrada',
        
        // Dato 3: Cantidad de encabezados H1
        totalEncabezadosH1: $('h1').length,
        
        // Dato 4: Cantidad de enlaces
        totalEnlaces: $('a').length,
        
        // Dato 5: Cantidad de imágenes
        totalImagenes: $('img').length,
        
        // Dato 6: Primer párrafo significativo
        primerParrafo: $('p').first().text().trim().substring(0, 200) || 'No hay párrafos',
        
        // Metadatos adicionales (útiles)
        urlProcesada: url,
        fechaExtraccion: new Date().toISOString()
    };
    
    return datos;
};

module.exports = { extractData };