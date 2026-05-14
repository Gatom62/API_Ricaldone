import nodemailer from "nodemailer"
import crypto, { verify } from "crypto"
import jsonwebtoken from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { config } from "../../config.js"

import profesorModel from "../models/profesores.js"

const registerController = {}

// Registrar
registerController.register = async (req, res) => {
            // Solicitamos los datos
        const {name,
lastName,
email,
password,
phone,
hireDate,
isActive,
isVerified,
loginAttempts,
timeOut } = req.body
    try {
        const existProfesor = await profesorModel.findOne({email})

        if (existProfesor) {
            return res.status(400).json({message: "Profesor already exist"})
        }

        const passwordHash = await bcrypt.hash(password, 10)

        const newProfesor = await profesorModel({
            name,
lastName,
email,
password: passwordHash,
phone,
hireDate,
isActive: true,
isVerified: false,
loginAttempts: 0,
timeOut: null
        })

        await newProfesor.save()

        const verificationToken = crypto.randomBytes(3).toString("hex")

        const tokenCode = jsonwebtoken.sign(
            {email, verificationToken},
            config.JWT.secret,
            {expiresIn: "15m"}
        )

        res.cookie("verificationToken", tokenCode, {maxAge: 15*60*1000})

        const transpoter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password
            }
        })

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Verificación de cuenta",
            text: "Para verificar tu cuenta utiliza este código: " + verificationToken + " expira en 15 minutos"
        }

        transpoter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log("Error send email" + error)
                return res.status(500).json({messsage: "Error"})
            }
            res.status(200).json({message: "Profesor register, verify your email"})
        })
        
    } catch (error) {
        console.error("Register profesor error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// Validar codigo
registerController.verifyCode = async (req, res) => {
    try {
        // Solicitamos los datos
        const { verificationCodeRequest } = req.body

        const token = req.cookies.verificationToken

        const decoded = jsonwebtoken.verify(token, config.JWT.secret)
        
        const { email, verificationCode : storedCode} = decoded

        if (verificationCodeRequest !== storedCode) {
            return res.status(400).json({message: "Invalid code"})
        }

        const profesor = await profesorModel.findOne({email})
        profesor.isVerified = true
        await profesor.save()

        res.clearCookie("verificationToken")

        res.json({message: "Email verified succefuly"})

    } catch (error) {
        console.error("Verify code profesor error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

export default registerController