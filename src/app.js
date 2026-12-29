import express from "express"

const app = express()

app.get("/", (req, res) => {
    res.send("Hello me")
})

export default app