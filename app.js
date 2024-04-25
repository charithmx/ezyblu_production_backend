var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var mongoose = require("mongoose");
var cors = require("cors");
var bodyParser = require('body-parser');
require('dotenv/config')

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var testAPIRouter = require("./routes/testAPI");
var projectAPIRouter = require("./routes/projects");
var formRouter = require('./routes/form');
var rowRouter = require('./routes/row');
var sectionRouter = require('./routes/section');
var elementRouter = require('./routes/element');
var tabRouter = require('./routes/tab');
var protoTypeRouter = require('./routes/prototype');
var templateRouter = require('./routes/template');
var uploadRouter = require('./routes/upload');
var carouselRouter = require('./routes/carousel');

var app = express();

var corsOptions = {
    origin: "http://localhost:3000"
}

app.use(cors(corsOptions));

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");

app.use(logger("dev"));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({
    limit: '50mb',
    parameterLimit: 100000,
    extended: true
}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, process.env.FILE_UPLOAD_LOCATION)));

app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/testAPI", testAPIRouter);
app.use("/projects", projectAPIRouter);
app.use("/forms", formRouter);
app.use("/rows", rowRouter);
app.use("/sections", sectionRouter);
app.use("/elements", elementRouter);
app.use("/tabs", tabRouter);
app.use("/protoType", protoTypeRouter);
app.use("/template", templateRouter);
app.use("/upload", uploadRouter);
app.use("/carousel", carouselRouter);


// catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});

//Connect to DB
mongoose.connect(
    process.env.DB_CONNECTION, { useNewUrlParser: true, useUnifiedTopology: true },
    () => {
        console.log("connected to db");
    }
);

// error handler
app.use(function(err, req, res, next) {
    // set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get("env") === "development" ? err : {};

    // render the error page
    res.status(err.status || 500);
    res.render("error");
});

module.exports = app;