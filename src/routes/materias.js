import express from "express";
import materiaController from "../controllers/materiasController.js"

const router = express.Router()

router.route("/").get(materiaController.findMaterias).post(materiaController.insertMateria)

router.route("/:id").put(materiaController.updateMateria).delete(materiaController.deleteMateria)

export default router