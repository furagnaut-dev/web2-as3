import express from "express"
import { findAll, getEvent } from "./controller.js"

export const router = express.Router()

router.get("/", findAll)
router.get("/:id", getEvent)

router.post("/events/api/:id", (req, res) => {
    res.send(`created and stuff ${req}`)
})

router.put("/events/api/:id", (req, res) => {
    res.send(`replaced and stuff ${req}`)
})

router.patch("/events/api/:id", (req, res) => {
    res.send(`changed fields and stuff ${req}`)
})

router.delete("/events/api/:id", (req, res) => {
    res.send(`deleted ${req}`)
})