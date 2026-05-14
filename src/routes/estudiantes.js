import express from "express";
import estudianteController from "../controllers/estudiantesController.js"

const router = express.Router()

router.route("/").get(estudianteController.findEstudiantes).post(estudianteController.insertEstudiante)

router.route("/:id").put(estudianteController.updateEsutiante).delete(estudianteController.deleteEstudiante)

export default router