import express from "express"
import guitarRouter from "./routes/guitar.js"
import musicRouter from "./routes/music.js"
import "dotenv/config"
const PORT = process.env.PORT

const app = express()

app.set("view engine", "ejs")

app.use(express.static("public"))

app.get("/", (req,res) => {
    res.render(
        "pages/home",
        {title: "This is my homepage!"}
    )
})

app.use("/guitar", guitarRouter)
app.use("/music", musicRouter)

app.listen(PORT, console.log(`Listening on ${PORT}`))