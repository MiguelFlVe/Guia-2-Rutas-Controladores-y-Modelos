import { Router } from "express";
import { pqrsController } from "../controllers/pqrsControllers.js";

export const pqrsRoutes = Router();

// Ruta get

pqrsRoutes.get("/", pqrsController.ver)

// Ruta get por id específico

pqrsRoutes.get("/:id", pqrsController.verEspec)

// Ruta post

pqrsRoutes.post("/", pqrsController.crear)

// Ruta put para modificar

pqrsRoutes.put("/:id", pqrsController.modificar)

// Ruta delete para eliminar

pqrsRoutes.delete("/:id", pqrsController.eliminar)