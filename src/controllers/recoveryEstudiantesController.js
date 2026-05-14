import jsonwebtoken from "jsonwebtoken"
import bcrypt from "bcryptjs"
import crypto, {verify} from "crypto"
import nodemailer from "nodemailer"
import {config} from "../../config.js"
import estudianteModel from "../models/estudiantes.js"
import {HTMLRecoveryEmail} from "../utils/sendEmailRecovery.js"


const recoveryController = {}

// Solicitar datos e inviar correo
recoveryController.requestCode = async (req, res) => {
    try {
        //Solicitamos los datos
        const { email } = req.body

        const estudianteFound = await estudianteModel.find({email})

        if (!estudianteFound) {
            return res.status(404).json({message: "User not found"})
        }

        const code = crypto.randomBytes(3).toString("hex")

        const token = jsonwebtoken.sign(
        {email, code, userType: "estudiante", verified: true},
        config.JWT.secret,
        {expiresIn: "15m"}
        )

        res.cookie("recoveryCookie", token, {maxAge: 15*60*1000})

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password
            }
        })

        const mailtOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Correo de recuperacion",
            body: "Use this code to recovery account",
            html: HTMLRecoveryEmail(code)
        }

        transporter.sendMail(mailtOptions, (error, info) => {
            if (error) {
                console.log("error" + error)
                return res.status(500).json({message: "Error"})
            }
            return res.status(200).json({message: "Email sent", success: true})
        })

    } catch (error) {
        console.error("Request code estudiante error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// Validar codigo de recuperacion
recoveryController.verifyCode = async (req, res) => {
    try {
        // Solicitamos los datos
        const { codeRequest } = req.body

        const token = req.cookies.recoveryCookie

        const decoded = jsonwebtoken.verify(token, config.JWT.secret)

        if (decoded.code !== codeRequest) {
            return res.status(400).json({message: "Invalid code"})
        }

        const newToken = jsonwebtoken.sign(
            {email: decoded.email, userType: "estudiante", verified: true},
            config.JWT.secret,
            {expiresIn: "15m"}
        )

        res.cookie("recoveryCookie", newToken, {maxAge: 15*60*100})

        return res.status(200).json({message: "Code verified succefuly"})

    } catch (error) {
        console.error("Verify code estudiante error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

// Guardar nueva contraseña
recoveryController.newPassowrd = async (req, res) => {
    try {
        // Solicitamos los datos
        const {newPassoword, confirmNewPassowrd } = req.body
        
        if (newPassoword !== confirmNewPassowrd) {
            return res.status(400).json({message: "Password doenst match"})
        }

        const token = req.cookies.recoveryCookie
        
        const decoded = jsonwebtoken.verify(token, config.JWT.secret)

        if (!decoded.verified) {
            return res.status(400).json({message: "Code not verified"})
        }

        const passwordHash = await bcrypt.hash(newPassoword, 10)

        await estudianteModel.findOneAndUpdate(
            {email: decoded.email},
            {password: passwordHash},
            {new: true}
        )

        res.clearCookie("recoveryCookie")

        return res.status(200).json({message: "Password update"})

    } catch (error) {
        console.error("New password estudiante error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

export default recoveryController