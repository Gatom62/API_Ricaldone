import express from "express";
import cors from "cors"
import cookieParser from "cookie-parser";
import limiter from "./src/middlewares/limiter.js"

// Importaciones de routes
import profesorRoutes from "./src/routes/profesores.js"
import estudianteRoutes from "./src/routes/estudiantes.js"
import especialidadRoutes from "./src/routes/especialidades.js"
import materiaRoutes from "./src/routes/materias.js"
import pagosMatriculasRoutes from "./src/routes/pagosMatriculas.js"

// Para iniciar sesion

// Profesoress
import loginProfesoresRoutes from "./src/routes/loginProfesores.js"
import registerProfesoresRoutes from "./src/routes/registerProfesores.js"
import recoveryPasswordProfesoresRoutes from "./src/routes/recoveryPasswordProfesores.js"
import logoutProfesoresRoutes from "./src/routes/logoutProfesores.js"

// Estudiantes
import loginEstudiantesRoutes from "./src/routes/loginEstudiantes.js"
import registerEstudiantesRoutes from "./src/routes/registerEstudiantes.js"
import recoveryPasswordEstudiantesRoutes from "./src/routes/recoveryPasswordEstudiantes.js"
import logoutEstudiantesRoutes from "./src/routes/logoutEstudiantes.js"

const app = express()

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}))

app.use(cookieParser())
app.use(express.json())
app.use(limiter)

//Rutas
app.use("/api/profesores", profesorRoutes)
app.use("/api/estudiantes", estudianteRoutes)
app.use("/api/especialidades", especialidadRoutes)
app.use("/api/materias", materiaRoutes)
app.use("/api/pagos", pagosMatriculasRoutes)

// Rutas para iniciar sesion

// Profesores
app.use("/api/loginProfesores", loginProfesoresRoutes)
app.use("/api/registerProfesores", registerProfesoresRoutes)
app.use("/api/recoveryPasswordProfesores", recoveryPasswordProfesoresRoutes)
app.use("/api/loginProfesores", loginProfesoresRoutes)
app.use("/api/logoutProfesores", logoutProfesoresRoutes)

// Estudiantes
app.use("/api/loginEstudiantes", loginEstudiantesRoutes)
app.use("/api/registerEstudiantes", registerEstudiantesRoutes)
app.use("/api/recoveryPasswordEstudiantes", recoveryPasswordEstudiantesRoutes)
app.use("/api/loginEstudiantes", loginEstudiantesRoutes)
app.use("/api/logoutEstudiantes", logoutEstudiantesRoutes)

export default app