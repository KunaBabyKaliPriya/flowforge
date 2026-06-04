const router = require("express").Router();
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");
const v = require("../validators/auth");
const a = require("../controllers/authController");
const p = require("../controllers/projectController");
const t = require("../controllers/taskController");
const c = require("../controllers/commentController");
const n = require("../controllers/notificationController");
const u = require("../controllers/userController");

router.post("/auth/register", validate(v.register), a.register);
router.post("/auth/login", validate(v.login), a.login);
router.post("/auth/refresh", a.refresh);
router.post("/auth/logout", auth.protect, a.logout);
router.get("/auth/me", auth.protect, a.me);

router.get("/projects", auth.protect, p.list);
router.post("/projects", auth.protect, p.create);
router.get("/projects/:id", auth.protect, p.get);
router.put("/projects/:id", auth.protect, p.update);
router.delete("/projects/:id", auth.protect, p.remove);
router.post("/projects/:id/members", auth.protect, p.addMember);

router.get("/tasks", auth.protect, t.list);
router.post("/tasks", auth.protect, t.create);
router.put("/tasks/:id", auth.protect, t.update);
router.delete("/tasks/:id", auth.protect, t.remove);

router.get("/comments/:taskId", auth.protect, c.list);
router.post("/comments", auth.protect, c.create);
router.delete("/comments/:id", auth.protect, c.remove);

router.get("/notifications", auth.protect, n.list);
router.put("/notifications/read", auth.protect, n.markRead);

router.get("/users", auth.protect, u.list);
router.get("/users/stats", auth.protect, u.stats);

module.exports = router;
