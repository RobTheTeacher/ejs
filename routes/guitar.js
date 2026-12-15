import express from "express"
import { gameArray } from "../data/data.js"

const guitarRouter = express.Router()

guitarRouter.get("/", (req, res) => {
    res.render("pages/content", 
        {
            title: "Guitars are the best",
            subTitle: "Six strings",
            decoration: true,
            type: "special",
            content: "Guitars are especially awesome",
            games: gameArray
        })
})

guitarRouter.get("/about", (req, res) => {
    res.render("pages/content", 
        {
            title: "About Guitars",
            subTitle: "Jamming!",
            type: "normal",
            content: "Guitars are great"
        })
})

export default guitarRouter