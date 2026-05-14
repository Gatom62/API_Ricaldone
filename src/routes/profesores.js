import express from "express";
import profesorController from "../controllers/profesoresController.js"

const router = express.Router()

router.route("/").get(profesorController.findProfesores).post(profesorController.insertProfesores)

router.route("/:id").put(profesorController.updateProfesores).delete(profesorController.deleteProfesores)

export default router