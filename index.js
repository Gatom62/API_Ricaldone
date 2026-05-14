import app from "./app.js"
import "./database.js"

async function main() {
    app.listen(400)
    console.log("Server on port 4000 😺")
}

main()