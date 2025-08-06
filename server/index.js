
const express = require('express');
const app = express();
const mysql = require('mysql');
const cors = require('cors');

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password:"",
    database: 'empleados_crud'
});

//consultas a bases de datos
app.post("/create", (req, res) => {
    const id = req.body.id; // Aunque no se usa, se mantiene por consistencia
    const nombre = req.body.nombre;
    const edad = req.body.edad;
    const pais = req.body.pais;
    const ocupacion = req.body.ocupacion;
    const anios = req.body.anios;

    const consulta = 'INSERT INTO empleados (nombres, edad, pais, ocupacion, anios) VALUES (?, ?, ?, ?, ?)';
    db.query(consulta, [nombre, edad, pais, ocupacion, anios], (error) => {
        if (error) {
            console.log('Error al insertar el empleado:', error);
            res.status(500).send('Error al insertar el empleado');
        } else {
            console.log('Empleado insertado correctamente');
            res.send('Empleado insertado correctamente');
        }
    });
});

//Actualizar BD
app.put("/update", (req, res) => {
    const id = req.body.id;
    const nombre = req.body.nombre;
    const edad = req.body.edad;
    const pais = req.body.pais;
    const ocupacion = req.body.ocupacion;
    const anios = req.body.anios;

    const consulta = 'UPDATE empleados SET nombres = ?, edad = ?, pais = ?, ocupacion = ?, anios = ? WHERE id = ?';
    db.query(consulta, [nombre, edad, pais, ocupacion, anios, id], 
        (error) => {
        if (error) {
            console.log('Error al actualizar el Registro:', error);
            res.status(500).send('Error al actualizar el Registro');
        } else {
            console.log('Registro actualizado correctamente');
            res.send('Registro actualizado correctamente');
        }
    });
});

//Eliminar registro
app.delete("/delete", (req, res) => {
    const id = req.body.id;

    const consulta = 'DELETE FROM empleados WHERE id = ?';
    db.query(consulta, [id], (error) => {
        if (error) {
            console.log('Error al eliminar el Registro:', error);
            res.status(500).send('Error al eliminar el Registro');
        } else {
            console.log('Registro eliminado correctamente');
            res.send('Registro eliminado correctamente');
        }
    });
});


//consulta empleados
app.get("/empleados", (req, res) => {
    db.query('SELECT * FROM empleados',
        (error, result) => {
            if (error) {
                console.log(error);
            } else {
                res.send(result);
            }
        });
});

app.listen(3001, () => {
    console.log('Server is running on port 3001');
});
