import mongoose, {Schema, model} from "mongoose";

/**
 * subjectName
 * teacher_id
 * isVailable
 */

const materiaSchema = new Schema (
    {
        subjectName: {
            type: String
        },
        teacher_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Profesores"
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

export default model("Materias", materiaSchema)