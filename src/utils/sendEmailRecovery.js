export const HTMLRecoveryEmail = (code) => {
    return `
    <div style="">
    <h2>Recuperacion de contraseña</h2>
    <p>Utiliza este codigo para establecer tu contraseña: </p>
    <div>
    <b>${code}</b>
    </div>
    <p>
    El codigo de recuperacion expira en 15 min
    </p>
    </div>
    `
}