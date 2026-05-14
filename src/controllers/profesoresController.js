import profesorModel from "../models/profesores.js"

const profesorController = {}

// SELECT
profesorController.findProfesores = async (req, res) => {
    try {
        
        const profesores = await profesorModel.find()

        // Por si no hay profesores
        if (profesores === 0) {
            return res.status(404).json({message: "Not data"})
        }

        return res.status(200).json(profesores)
        
    } catch (error) {
        console.error("Find profesores error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// INSERT
profesorController.insertProfesores = async (req, res) => {
    try {

        // Solicitamos los datos
        const { name, lastName, email, password, phone, hireDate, isActive, isVerified, loginAttempts, timeOut } = req.body

        const newProfesor = new profesorModel({
            name, lastName, email, password, phone, hireDate, isActive: true, isVerified: false, loginAttempts: 0, timeOut: null
        })

        await newProfesor.save()

        return res.status(201).json({message: "Profesor saved"})
        
    } catch (error) {
        console.error("Insert profesores error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// UPDATE
profesorController.updateProfesores = async (req, res) => {
    try {
        // Solicitamos los datos
        const {id} = req.params.id
        const { name, lastName, email, password, phone, hireDate, isActive, isVerified, loginAttempts, timeOut } = req.body

        const updateProfesor = new profesorModel.findByIdAndUpdate(
            id,
        {
            name, lastName, email, phone, hireDate, isActive, isVerified, loginAttempts, timeOut
        },
        {
            new: true,
            runValidators: true
        }
        )

        // Por si no encontro por id
        if (!updateProfesor) {
            return res.status(404).json({message: "Profesor not found"})
        }

        // Por si lo encuentra y lo actualiza
        return res.status(200).json({message: "Profesor deleted", data: updateProfesor})

    } catch (error) {
        console.error("Update profesores error" + error);
        return res.status(500).json({message: "Profesor update"})
    }
}

// DELETE
profesorController.deleteProfesores = async (req, res) => {
    try {
        // Solicitamos los datos
        const {id} = req.params.id

        const deleteProfesor = await profesorModel.findByIdAndDelete(id)

        // Si no encuentra el id
        if (!deleteProfesor) {
            return res.status(404).json({message: "Profesor not found"})
        }

        // Si lo encuentra y lo elimina
        return res.status(200).json({message: "Profesor deleted"})
        
    } catch (error) {
        console.error("Delete profesores error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

export default profesorController