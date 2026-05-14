import materiaModel from "../models/materias.js"

const materiaController = {}

// SELECT
materiaController.findMaterias = async (req, res) => {
    try {
        
        const materias = await materiaModel.find()

        // Por si no hay materias
        if (materias === 0) {
            return res.status(404).json({message: "Not data"})
        }

        return res.status(200).json(materias)
        
    } catch (error) {
        console.error("Find materias error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// INSERT
materiaController.insertMateria = async (req, res) => {
    try {

        // Solicitamos los datos
        const { subjectName,
teacher_id,
isVailable, } = req.body

        const newMateria = new materiaModel({
            subjectName,
teacher_id,
isVailable: true,
        })

        await newMateria.save()

        return res.status(201).json({message: "Materia saved"})
        
    } catch (error) {
        console.error("Insert Materia error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// UPDATE
materiaController.updateMateria = async (req, res) => {
    try {
        // Solicitamos los datos
        const {id} = req.params.id
        const { subjectName,
teacher_id,
isVailable, } = req.body

        const updateMateria = new materiaModel.findByIdAndUpdate(
            id,
        {
subjectName,
teacher_id,
isVailable,
        },
        {
            new: true,
            runValidators: true
        }
        )

        // Por si no encontro por id
        if (!updateMateria) {
            return res.status(404).json({message: "Materia not found"})
        }

        // Por si lo encuentra y lo actualiza
        return res.status(200).json({message: "Materia deleted", data: updateMateria})

    } catch (error) {
        console.error("Update Materia error" + error);
        return res.status(500).json({message: "Materia update"})
    }
}

// DELETE
materiaController.deleteMateria = async (req, res) => {
    try {
        // Solicitamos los datos
        const {id} = req.params.id

        const deleteMateria = await materiaModel.findByIdAndDelete(id)

        // Si no encuentra el id
        if (!deleteMateria) {
            return res.status(404).json({message: "Materia not found"})
        }

        // Si lo encuentra y lo elimina
        return res.status(200).json({message: "Materia deleted"})
        
    } catch (error) {
        console.error("Delete Materia error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

export default materiaController