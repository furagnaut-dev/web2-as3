import express from "express"
import { deleteEvent, findAll, getEvent, patchEvent, postEvent, putEvent } from "./controller.js"

export const router = express.Router()

router.get("/", findAll)
router.get("/:id", getEvent)

router.post("/", postEvent)

router.put("/:id", putEvent)

router.patch("/:id", patchEvent)

router.delete("/:id", deleteEvent)