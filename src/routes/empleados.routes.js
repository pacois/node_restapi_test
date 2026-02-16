import {Router} from 'express'
import {getEmpleados, getEmpleado, createEmpleado, deleteEmpleado, updateEmpleado, updateEmpleadoX}
 from '../controllers/empleados.controllers.js'

const router = Router()

router.get('/empleados', getEmpleados)

router.get('/empleado/:id', getEmpleado)

router.post('/empleado', createEmpleado)

router.delete('/empleado/:id', deleteEmpleado)

router.put('/empleado/:id', updateEmpleado)

router.patch('/empleado/:id', updateEmpleadoX)

export default router