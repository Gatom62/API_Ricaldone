import especialidadModel from "../models/especialidades.js"

const especialidadController = {}

// SELECT
especialidadController.findEspecialidades = async (req, res) => {
    try {
        
        const especialidades = await especialidadModel.find()

        // Por si no hay especialidades
        if (especialidades === 0) {
            return res.status(404).json({message: "Not data"})
        }

        return res.status(200).json(especialidades)
        
    } catch (error) {
        console.error("Find especialidades error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// INSERT
especialidadController.insertEspecialidad = async (req, res) => {
    try {

        // Solicitamos los datos
        const { specialityName,
isVailable, } = req.body

        const newEspecialidad = new especialidadModel({
            specialityName,
isVailable: true,
        })

        await newEspecialidad.save()

        return res.status(201).json({message: "Especialidad saved"})
        
    } catch (error) {
        console.error("Insert Especialidad error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// UPDATE
especialidadController.updateEspecialidad = async (req, res) => {
    try {
        // Solicitamos los datos
        const {id} = req.params.id
        const { specialityName,
isVailable,} = req.body

        const updateEspecialidad = new especialidadModel.findByIdAndUpdate(
            id,
        {
specialityName,
isVailable,
        },
        {
            new: true,
            runValidators: true
        }
        )

        // Por si no encontro por id
        if (!updateEspecialidad) {
            return res.status(404).json({message: "Especialidad not found"})
        }

        // Por si lo encuentra y lo actualiza
        return res.status(200).json({message: "Especialidad deleted", data: updateEspecialidad})

    } catch (error) {
        console.error("Update Especialidad error" + error);
        return res.status(500).json({message: "Especialidad update"})
    }
}

// DELETE
especialidadController.deleteEspecialidad = async (req, res) => {
    try {
        // Solicitamos los datos
        const {id} = req.params.id

        const deleteEspecialidad = await especialidadModel.findByIdAndDelete(id)

        // Si no encuentra el id
        if (!deleteEspecialidad) {
            return res.status(404).json({message: "Especialidad not found"})
        }

        // Si lo encuentra y lo elimina
        return res.status(200).json({message: "Especialidad deleted"})
        
    } catch (error) {
        console.error("Delete Especialidad error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

export default especialidadController