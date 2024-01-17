var express = require("express");
const helper = require("../helper");
const { post } = require("../app");
var router = express.Router();
const Row = require("../models/Row");

router.get("/", function (req, res, next) {});

router.post("/create", async function (req, res, next) {
  const row = new Row({
    id: req.body.id,
    type: req.body.type,
    formId: req.body.formId,
    tabId: req.body.tabId,
    sortKey: req.body.sortKey,
    height: req.body.height,
    rowHighlight: req.body.rowHighlight,
    verticalAlign: req.body.verticalAlign,
    horizontalAlign: req.body.horizontalAlign,
    cssStyles: req.body.cssStyles,
    remark1: req.body.remark1,
    remark2: req.body.remark2,
    remark3: req.body.remark3,
    remark4: req.body.remark4,
    createdTime: helper.getTimestamp(),
    lastUpdatedTime: helper.getTimestamp(),
  });

  try {
    const savedRow = await row.save();
    res.json({ data: savedRow, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/update", async function (req, res, next) {
  try {
    const updatedRowBody = req.body;
    updatedRowBody.lastUpdatedTime = helper.getTimestamp();
    const updatedRow = await Row.updateOne(
      { _id: req.body._id },
      { $set: updatedRowBody }
    );
    res.json({ data: updatedRow, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/delete", async function (req, res, next) {
  try {
    var rowsDelete = [];

    req.body.forEach(function (item) {
      rowsDelete.push(item._id);
    });

    const deletedRows = await Row.deleteMany({ _id: { $in: rowsDelete } });
    res.json({ data: deletedRows, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/move", async function (req, res, next) {
  try {
    var rowsDelete = [];

    req.body.forEach(function (item) {
      rowsDelete.push(item._id);
    });

    const deletedRows = await Row.deleteMany({ _id: { $in: rowsDelete } });
    const addedRows = await Row.insertMany(req.body);
    res.json({ data: addedRows, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/copy", async function (req, res, next) {
  try {
    var rowsCopied = [];

    req.body.forEach(async function (row) {
      let newRow = new Row({
        id: row.id,
        type: row.type,
        formId: row.formId,
        tabId: row.tabId,
        sortKey: row.sortKey,
        rowHighlight: row.rowHighlight,
        height: row.height,
        verticalAlign: req.body.verticalAlign,
        horizontalAlign: req.body.horizontalAlign,
        cssStyles: req.body.cssStyles,
        remark1: req.body.remark1,
        remark2: req.body.remark2,
        remark3: req.body.remark3,
        remark4: req.body.remark4,
        createdTime: helper.getTimestamp(),
        lastUpdatedTime: helper.getTimestamp(),
      });

      const savedRow = await newRow.save();
      rowsCopied.push(savedRow);
    });

    res.json({ data: rowsCopied, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

module.exports = router;
