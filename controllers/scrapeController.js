const cheerio = require('cheerio');

// Función para validar URL
const isValidUrl = (url) => {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

// Función para extraer datos con Cheerio
const extractData = (html, url) => {
    const $ = cheerio.load(html);
    
    const datos = {
        tituloPagina: $('title').text().trim() || 'No encontrado',
        descripcion: $('meta[name="description"]').attr('content') || 'No encontrada',
        totalEncabezadosH1: $('h1').length,
        totalEnlaces: $('a').length,
        totalImagenes: $('img').length,
        primerParrafo: $('p').first().text().trim().substring(0, 200) || 'No hay párrafos',
        urlProcesada: url,
        fechaExtraccion: new Date().toISOString()
    };
    
    return datos;
};

// Controlador principal
const scrapeHTML = async (req, res) => {
    try {
        const { url } = req.body;

        // Validación 1: URL existe
        if (!url) {
            return res.status(400).json({ 
                error: '❌ Se requiere una URL en el campo "url"' 
            });
        }

        // Validación 2: URL válida
        if (!isValidUrl(url)) {
            return res.status(400).json({ 
                error: '❌ La URL proporcionada no es válida' 
            });
        }

        // Obtener HTML de la URL
        let html;
        try {
            const fetch = await import('node-fetch');
            const response = await fetch.default(url);
            html = await response.text();
        } catch (error) {
            return res.status(404).json({ 
                error: '❌ No se pudo acceder a la URL. Verifica que exista y sea accesible.' 
            });
        }

        // Validación 3: HTML no vacío
        if (!html || html.trim().length < 100) {
            return res.status(404).json({ 
                error: '❌ El HTML obtenido está vacío o es muy pequeño' 
            });
        }

        // Extraer datos con Cheerio
        const datosExtraidos = extractData(html, url);

        // Respuesta exitosa
        return res.status(200).json({
            success: true,
            mensaje: '✅ Datos extraídos correctamente',
            datos: datosExtraidos
        });

    } catch (error) {
        console.error('Error:', error);
        return res.status(500).json({ 
            error: '❌ Error interno del servidor al procesar la solicitud' 
        });
    }
};

module.exports = { scrapeHTML };