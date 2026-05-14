import estudianteModel from "../models/estudiantes.js"

const estudianteController = {}

// SELECT
estudianteController.findEstudiantes = async (req, res) => {
    try {
        
        const estudiantes = await estudianteModel.find()

        // Por si no hay estudiantes
        if (estudiantes === 0) {
            return res.status(404).json({message: "Not data"})
        }

        return res.status(200).json(estudiantes)
        
    } catch (error) {
        console.error("Find estudiantes error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// INSERT
estudianteController.insertEstudiante = async (req, res) => {
    try {

        // Solicitamos los datos
        const { name,
lastName,
email,
password,
birthdate,
speciality_id,
carnet,
phone,
isVerified,
loginAttempts,
timeOut } = req.body

        const newEstudiante = new estudianteModel({
            name,
lastName,
email,
password,
birthdate,
speciality_id,
carnet,
phone,
isVerified: false,
loginAttempts: 0,
timeOut: null
        })

        await newEstudiante.save()

        return res.status(201).json({message: "Estudiante saved"})
        
    } catch (error) {
        console.error("Insert estudiante error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// UPDATE
estudianteController.updateEsutiante = async (req, res) => {
    try {
        // Solicitamos los datos
        const {id} = req.params.id
        const { name,
lastName,
email,
password,
birthdate,
speciality_id,
carnet,
phone,
isVerified,
loginAttempts,
timeOut } = req.body

        const updateEstudiante = new estudianteModel.findByIdAndUpdate(
            id,
        {
            name,
lastName,
email,
password,
birthdate,
speciality_id,
carnet,
phone,
isVerified,
loginAttempts,
timeOut
        },
        {
            new: true,
            runValidators: true
        }
        )

        // Por si no encontro por id
        if (!updateEstudiante) {
            return res.status(404).json({message: "Estudiante not found"})
        }

        // Por si lo encuentra y lo actualiza
        return res.status(200).json({message: "Estudiante deleted", data: updateEstudiante})

    } catch (error) {
        console.error("Update estudiante error" + error);
        return res.status(500).json({message: "Estudiante update"})
    }
}

// DELETE
estudianteController.deleteEstudiante = async (req, res) => {
    try {
        // Solicitamos los datos
        const {id} = req.params.id

        const deleteEstudiante = await estudianteModel.findByIdAndDelete(id)

        // Si no encuentra el id
        if (!deleteEstudiante) {
            return res.status(404).json({message: "Estudiante not found"})
        }

        // Si lo encuentra y lo elimina
        return res.status(200).json({message: "Estudiante deleted"})
        
    } catch (error) {
        console.error("Delete estudiante error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

export default estudianteController