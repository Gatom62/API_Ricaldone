import express from "express";
import especialidadController from "../controllers/especialidadesController.js"

const router = express.Router()

router.route("/").get(especialidadController.findEspecialidades).post(especialidadController.insertEspecialidad)

router.route("/:id").put(especialidadController.updateEspecialidad).delete(especialidadController.deleteEspecialidad)

export default router