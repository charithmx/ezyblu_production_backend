var express = require("express");
const { post } = require("../app");
const Template = require("../models/Template");
var router = express.Router();


router.post("/create", async function(req, res, next) {
    const template = new Template({
        name: req.body.name,
        rowList: req.body.rowList,
        sectionList: req.body.sectionList,
        elementList: req.body.elementList,
        tabList: req.body.tabList,
    });

    try {
        const savedTemplate = await template.save();
        res.json({ data: savedTemplate, message: "Success" });
    } catch (err) {
        res.json({ message: err });
    }
});

module.exports = router;