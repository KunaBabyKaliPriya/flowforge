const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");
const xss = require("xss-clean");

const routes = require("./routes");
const errorHandler = require("./middleware/error");

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || true, credentials: true }));
app.use(express.json({ limit: "5mb" }));
app.use(cookieParser());
app.use(compression());
app.use(mongoSanitize());
app.use(xss());
app.use(morgan("dev"));
app.use("/api", rateLimit({ windowMs: 15*60*1000, max: 600 }));

app.get("/health", (_req, res) => res.json({ ok: true, service: "flowforge-api" }));
app.use("/api", (req, _res, next) => { req.io = app.get("io"); next(); }, routes);

app.use(errorHandler);
module.exports = app;
