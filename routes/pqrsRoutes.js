import { Router } from "express";
import { pqrsController } from "../controllers/pqrsControllers.js";

export const pqrsRoutes = Router();

// Ruta get

pqrsRoutes.get("/", pqrsController.ver)

// Ruta get por id específico

pqrsRoutes.get("/:id", pqrsController.verEspec)