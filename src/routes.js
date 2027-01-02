import express from "express"
import { deleteEvent, findAll, getEvent, patchEvent, postEvent, putEvent } from "./controller.js"
import { validate } from "./middleware/validate.js"

export const router = express.Router()

router.get("/", findAll)
router.get("/:id", getEvent)
router.post("/", validate,postEvent)
router.put("/:id",validate, putEvent)
router.patch("/:id", patchEvent)
router.delete("/:id", deleteEvent)
