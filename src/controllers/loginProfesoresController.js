import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken"
import {config} from "../../config.js"

import profesorModel from "../models/profesores.js"

const loginController = {}

// Login
loginController.login = async (req, res) => {
    try {
        // Solicitamos datos
        const { email, password } = req.body

        const profesorFound = await profesorModel.findOne({email})

        if (!profesorFound) {
            return res.status(404).json({message: "Email not found"})
        }

        if (profesorFound.timeOut && profesorFound.timeOut > Date.now()) {
            return res.status(403).json({message: "Account blocked"})
        }

        const isMatch = await bcrypt.compare(password, profesorFound.password)

        if (!isMatch) {
            
            profesorFound.loginAttempts = (profesorFound.loginAttempts || 0) + 1

            if (profesorFound.loginAttempts >= 5) {
                profesorFound.timeOut = Date.now() + 15*60*1000
                profesorFound.loginAttempts = 0
                await profesorFound.save()

                return res.status(403).json({message: "Account blocked"})
            }

            await profesorFound.save()
            
            return res.status(401).json({message: "Incorrect password"})
        }

        profesorFound.loginAttempts = 0
        profesorFound.timeOut = null
        await profesorFound.save()

        const token = jsonwebtoken.sign(
            {
                id: profesorFound._id,
                userType: "profesor"
            },
                config.JWT.secret,
                {expiresIn: "30d"}
        )

        res.cookie("authCookie", token)

        return res.status(200).json({message: "Succefuly login"})
        
    } catch (error) {
        console.error("Login profesor error" + error);
        return res.status(500).json({message: "Internal server errro"})
    }
}

export default loginController