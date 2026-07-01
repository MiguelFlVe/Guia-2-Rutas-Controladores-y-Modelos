import { pqrsModel } from "../models/pqrsModels.js";

let datos = pqrsModel;

export const pqrsController = {
    ver : (req, res) => {
        return res.status(200).json({
            message: "Visualización de los pqrs",

            data : datos
        });
    },

    verEspec : (req, res) => {
        // Obtener el id de la URL
        let id = req.params.id;

        return res.status(200).json({
            message: `Visualización del pqrs con id ${id}`,

            data : datos.filter(pqrs => pqrs.id === id)
        });
    },

    crear : (req, res) => {
        // Obtener los datos del cuerpo de la solicitud
        let { user, pqrs } = req.body;

        // Validar que se envíen los datos requeridos
        if (!user || !pqrs) {
            return res.status(400).json({
                message: "Faltan datos requeridos: user y pqrs",
                data: null
            });
        }

        // Crear un nuevo pqrs con id aleatorio
        let nuevoPqrs = {
            id: Math.random().toString(36).substr(2, 9),
            user: user,
            pqrs: pqrs
        };

        pqrsModel.push(nuevoPqrs);

        return res.status(201).json({
            message: "PQRS creado exitosamente",
            data: nuevoPqrs
        });
    },

    modificar : (req, res) => {
        // Obtener el id de la URL
        let id = req.params.id;
        
        // Obtener los datos del cuerpo de la solicitud
        let modPqrs = req.body;

        // Encontrar el índice del pqrs a modificar
        let index = pqrsModel.findIndex(pqrs => pqrs.id === id);

        if (index !== -1) {
            // Reemplazar el pqrs con los nuevos datos
            pqrsModel[index] = { ...pqrsModel[index], ...modPqrs };
            
            return res.status(200).json({
                message: "PQRS modificado exitosamente",
                data: pqrsModel[index]
            });
        } else {
            return res.status(404).json({
                message: `No se encontró PQRS con id ${id}`,
                data: null
            });
        }
    },

    eliminar : (req, res) => {
        // Obtener el id de la URL
        let id = req.params.id;

        // Encontrar el índice del pqrs a eliminar
        let index = pqrsModel.findIndex(pqrs => pqrs.id === id);

        if (index !== -1) {
            // Eliminar el pqrs
            let eliminado = pqrsModel.splice(index, 1);
            
            return res.status(200).json({
                message: "PQRS eliminado exitosamente",
                data: eliminado
            });
        } else {
            return res.status(404).json({
                message: `No se encontró PQRS con id ${id}`,
                data: null
            });
        }
    }
};