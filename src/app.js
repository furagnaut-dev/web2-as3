import express from "express"
import {router} from "./routes.js"
import { logger } from "./middleware/logger.js"
import { requestID } from "./middleware/requestID.js"
import { notFound } from "./middleware/notFound.js"
import { errorHandler } from "./middleware/error.js"

export const app = express()

app.use(requestID)
app.use(express.json())
app.use(logger)

app.use("/api/events", router)
app.use(notFound)
app.use(errorHandler)
