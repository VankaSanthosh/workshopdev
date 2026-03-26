const router = require("express").Router();
const ctrl = require("../controllers/note.controller");
const auth = require("../middleware/auth.middleware");

router.post("/", auth, ctrl.createNote);
router.get("/", auth, ctrl.getNotes);

module.exports = router;