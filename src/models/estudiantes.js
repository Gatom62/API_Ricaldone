import mongoose, {Schema, model} from "mongoose";

/**
 * name
 * lastName
 * email
 * password
 * birthdate
 * speciality_id
 * carnet
 * phone
 * isVerified
 * loginAttempts
 * timeOut
 */

const estudianteSchema = new Schema (
    {
        name: {
            type: String
        },
        lastName: {
            type: String
        },
        email: {
            type: String
        },
        password: {
            type: String
        },
        birthdate: {
            type: Date
        },
        speciality_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Especialidades"
        },
        phone: {
            type: String
        },
        carnet: {
            type: Number
        },
        isVerified: {
            type: Boolean
        },
        loginAttempts: {
            type: Number
        },
        timeOut: {
            type: Date
        }
    },
    {
        timestamps: true,
        strict: false
    }
)

export default model("Estudiantes", estudianteSchema)