import express from "express"
import {getAllNotes} from "../controllers/controllers.js"
import { createNotes } from "../controllers/controllers.js"
import { update } from "../controllers/controllers.js"
import { deleteNotes } from "../controllers/controllers.js"
import { getNoteByid } from "../controllers/controllers.js"

const router = express.Router();

router.get("/", getAllNotes)
router.get("/:id", getNoteByid)
router.post("/", createNotes)
router.put("/:id", update)
router.delete("/:id", deleteNotes)

export default router;