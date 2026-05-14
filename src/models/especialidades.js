import mongoose, {Schema, model} from "mongoose";

/**
 * specialityName
 * isVailable
 */

const especialidadSchema = new Schema (
    {
        specialityName: {
            type: String
        },
        isVailable: {
            type: Boolean
        }
    },
    {
        timestamps: true,
        strict: false
    }
)

export default model("Especialidades", especialidadSchema)