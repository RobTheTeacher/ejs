import express from "express"

const musicRouter = express.Router()

musicRouter.get("/", (req, res) => {
    res.render("pages/content", {title: "Music is the best"})
})

musicRouter.get("/about", (req, res) => {
    res.render("pages/content", {title: "About Music"})
})

export default musicRouter