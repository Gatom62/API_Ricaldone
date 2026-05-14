import mongoose, {Schema, model} from "mongoose";

/**
 * student_id
 * amount
 * paymentDate
 * method
 * status
 * referenceNumber
 */

const pagosSchema = new Schema (
    {
        student_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Estudiantes"
        },
        amount: {
            type: Number
        },
        paymentDate: {
            type: Date
        },
        method: {
            type: String
        },
        status: {
            type: Boolean
        },
        referenceNumber: {
            type: Number
        }
    },
    {
        timestamps: true,
        strict: false
    }
)

export default model("Pagos", pagosSchema)