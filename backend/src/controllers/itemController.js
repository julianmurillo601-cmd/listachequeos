const pool = require('../config/db');

const getItem = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM items');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json ({ error: 'Error al obtener los items' });
    }
};

const createItem = async (req, res) => {
    try {
        const { nombremio, compramio } = req.body;
        //console.log('Datos recibidos en el backend:', req.body);

        if (!nombremio || String(compramio).trim() === '') {
            return res.status(400).json({ error: 'error El nombre es obligatorio' });
        }

        const query = 'INSERT INTO items (nombre, comprado) VALUES ($1, $2) RETURNIG *;';
        const values = [String(nombremio).trim(), Boolean(compramio)];
        const result = await pool.query(query,values);

       // const { nombremio,compramio} = { nombremio: req.body.nombremio, compramio: req.body.compramio };
         //const { nombremio,compramio} = req.body;
        //const query = `INSERT INTO items (nombre,comprado) VALUES ('${nombremio}','${compramio}') RETURNING *;`;
        //const result = await pool.query(query);

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Error al crear el item '+error.message });  
        
    }
};

module.exports = {
    getItem,
    createItem
};