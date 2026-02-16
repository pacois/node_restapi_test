import { conn } from "../db.js"

export const getEmpleados = async (req, res) => {
    try {
        //throw new Error('DB error')
        const [rows] = await conn.query('SELECT * FROM empleados')
        res.json(rows)
    } catch (error) {
        return res.status(500).json({
            message: 'algo no funciono!!'
        })
    }
}

export const getEmpleado = async (req, res) => {
    try {
        console.log(req.params.id)
        const [rows] = await conn.query('SELECT * FROM empleados WHERE id = ?', [req.params.id])

        if (rows.length <= 0) return res.status(404).json({
            message: 'no se encontro empleado'
        })

        console.log(rows)
        res.json(rows[0])
    } catch (error) {
        return res.status(500).json({
            message: 'algo no funciono!!'
        })
    }
}

export const createEmpleado = async (req, res) => {
    try {
        const { nombre, salario } = req.body
        const [rows] = await conn.query('INSERT INTO empleados (nombre, salario) VALUES (?, ?)', [nombre, salario])
        res.send({
            id: rows.insertId,
            nombre,
            salario,
        })
    } catch (error) {
        return res.status(500).json({
            message: 'algo no funciono!!'
        })
    }
}

export const deleteEmpleado = async (req, res) => {
    try {
        console.log(req.params.id)
        const [result] = await conn.query('DELETE FROM empleados WHERE id = ?', [req.params.id])

        if (result.affectedRows <= 0) return res.status(404).json({
            message: 'no se encontro empleado'
        })

        res.sendStatus(204)
    } catch (error) {
        return res.status(500).json({
            message: 'algo no funciono!!'
        })
    }
}

export const updateEmpleado = async (req, res) => {
    try {
        const { id } = req.params
        const { nombre, salario } = req.body
        const [result] = await conn.query('UPDATE empleados SET nombre = ?, salario = ? WHERE id = ?', [nombre, salario, id])

        console.log(result)

        if (result.affectedRows === 0) return res.status(404).json({
            message: 'no se encontro empleado'
        })

        const [rows] = await conn.query('SELECT * FROM empleados WHERE id = ?', [id])
        res.json(rows[0])
    } catch (error) {
        return res.status(500).json({
            message: 'algo no funciono!!'
        })
    }
}

export const updateEmpleadoX = async (req, res) => {
    try {
        const { id } = req.params
        const { nombre, salario } = req.body
        const [result] = await conn.query('UPDATE empleados SET nombre = IFNULL(?, nombre), salario = IFNULL(?, salario) WHERE id = ?', [nombre, salario, id])

        console.log(result)

        if (result.affectedRows === 0) return res.status(404).json({
            message: 'no se encontro empleado'
        })

        const [rows] = await conn.query('SELECT * FROM empleados WHERE id = ?', [id])
        res.json(rows[0])
    } catch (error) {
        return res.status(500).json({
            message: 'algo no funciono!!'
        })
    }
}
