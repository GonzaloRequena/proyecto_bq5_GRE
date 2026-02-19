const express = require("express");
const router = express.Router();
const { getConnection } = require("../db");

// ==========================================
// ENDPOINTS DE PERSONAJES
// ==========================================

// 1. Obtener todos los personajes

router.get("/personajes", async (req, res) => {
  let conn;

  try {
     conn = await getConnection();
     const result = await conn.execute(`
      SELECT
        ID          AS "id",
        NOMBRE      AS "nombre",
        RAZA        AS "raza",
        DESCRIPCION AS "descripcion",
        AFILIACION  AS "afiliacion",
        IMAGEN      AS "imagen"
      FROM PERSONAJES
      ORDER BY NOMBRE
    `);

    res.json(result.rows);

  } catch (e) {
    
    res.status(500).json({
      error: "Error listando personajes",
      details: e.message
    });

  } finally {
   
    if (conn) await conn.close();
  }
});

// 2. Buscar personaje por nombre
router.get("/personajes/buscar/:nombre", async (req, res) => {
    let conn;
    try {
        conn = await getConnection();
        const { nombre } = req.params;
        const result = await conn.execute(
            `SELECT
                ID          AS "id",
                NOMBRE      AS "nombre",
                RAZA        AS "raza", 
                DESCRIPCION AS "descripcion",
                AFILIACION  AS "afiliacion", 
                IMAGEN      AS "imagen"
             FROM PERSONAJES 
             WHERE UPPER(NOMBRE) LIKE UPPER(:nombre) 
             ORDER BY NOMBRE`,
            [`%${nombre}%`]
        );
        res.json(result.rows);
    } catch (e) {
        res.status(500).json({ error: "Error al buscar personaje", details: e.message });
    } finally {
        if (conn) await conn.close();
    }
});

// 3. Filtrar personajes por raza
router.get("/personajes/raza/:raza", async (req, res) => {
    let conn;
    try {
        conn = await getConnection();
        const raza = req.params.raza;
        const result = await conn.execute(
            `SELECT
                ID          AS "id",
                NOMBRE      AS "nombre",
                RAZA        AS "raza",
                DESCRIPCION AS "descripcion",
                AFILIACION  AS "afiliacion",
                IMAGEN      AS "imagen"
             FROM PERSONAJES 
             WHERE UPPER(RAZA) = UPPER(:raza) 
             ORDER BY NOMBRE`,
            { raza }
        );
        res.json(result.rows);
    } catch (e) {
        res.status(500).json({ error: "Error al filtrar por raza", details: e.message });
    } finally {
        if (conn) await conn.close();
    }
});

// ==========================================
// ENDPOINTS DE LUGARES
// ==========================================

// 4. Obtener todos los lugares
router.get("/lugares", async (req, res) => {
    let conn;
    try {
        conn = await getConnection();
        const result = await conn.execute(`
            SELECT 
                ID          AS "id",
                NOMBRE      AS "nombre", 
                TIPO        AS "tipo", 
                REGION      AS "region", 
                DESCRIPCION AS "descripcion", 
                IMAGEN      AS "imagen"
            FROM LUGARES 
            ORDER BY NOMBRE
        `);
        res.json(result.rows);
    } catch (e) {
        res.status(500).json({ error: "Error listando lugares", details: e.message });
    } finally {
        if (conn) await conn.close();
    }
});

// 5. Filtrar lugares por tipo (Otra opción de categoría)
router.get("/lugares/tipo/:tipo", async (req, res) => {
    let conn;
    try {
        conn = await getConnection();
        const tipo = req.params.tipo;
        const result = await conn.execute(
            `SELECT ID          AS "id",
                    NOMBRE      AS "nombre", 
                    TIPO        AS "tipo", 
                    REGION      AS "region", 
                    DESCRIPCION AS "descripcion", 
                    IMAGEN      AS "imagen"
             FROM LUGARES 
             WHERE UPPER(TIPO) = UPPER(:tipo) 
             ORDER BY NOMBRE`,
            { tipo }
        );
        res.json(result.rows);
    } catch (e) {
        res.status(500).json({ error: "Error al filtrar lugares", details: e.message });
    } finally {
        if (conn) await conn.close();
    }
});

module.exports = router;