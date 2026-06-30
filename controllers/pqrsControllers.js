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
        let id = 2;

        return res.status(200).json({
            message: `Visualización del pqrs con id ${id}`,

            data : 
        });
    },

    crear : (req, res) => {
        return pqrsModel;
    },

    modificar : (req, res) => {
        return pqrsModel;
    },

    eliminar : (req, res) => {
        return pqrsModel;
    }
};