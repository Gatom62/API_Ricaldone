import pagoModel from "../models/pagosMatriculas.js"

const pagoController = {}

// SELECT
pagoController.findPagos = async (req, res) => {
    try {
        
        const pagos = await pagoModel.find()

        // Por si no hay pagos
        if (pagos === 0) {
            return res.status(404).json({message: "Not data"})
        }

        return res.status(200).json(pagos)
        
    } catch (error) {
        console.error("Find pagos error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// INSERT
pagoController.insertPago = async (req, res) => {
    try {

        // Solicitamos los datos
        const { student_id,
amount,
paymentDate,
method,
status,
referenceNumber, } = req.body

        const newPago = new pagoModel({
            student_id,
amount,
paymentDate,
method,
status: true,
referenceNumber,
        })

        await newPago.save()

        return res.status(201).json({message: "Pago saved"})
        
    } catch (error) {
        console.error("Insert pago error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// UPDATE
pagoController.updatePago = async (req, res) => {
    try {
        // Solicitamos los datos
        const {id} = req.params.id
        const { student_id,
amount,
paymentDate,
method,
status,
referenceNumber, } = req.body

        const updatePago = new pagoModel.findByIdAndUpdate(
            id,
        {
student_id,
amount,
paymentDate,
method,
status,
referenceNumber,
        },
        {
            new: true,
            runValidators: true
        }
        )

        // Por si no encontro por id
        if (!updatePago) {
            return res.status(404).json({message: "Pago not found"})
        }

        // Por si lo encuentra y lo actualiza
        return res.status(200).json({message: "Pago deleted", data: updatePago})

    } catch (error) {
        console.error("Update pago error" + error);
        return res.status(500).json({message: "Pago update"})
    }
}

// DELETE
pagoController.deletePago = async (req, res) => {
    try {
        // Solicitamos los datos
        const {id} = req.params.id

        const deletePago = await pagoModel.findByIdAndDelete(id)

        // Si no encuentra el id
        if (!deletePago) {
            return res.status(404).json({message: "Pago not found"})
        }

        // Si lo encuentra y lo elimina
        return res.status(200).json({message: "Pago deleted"})
        
    } catch (error) {
        console.error("Delete pago error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

export default pagoController