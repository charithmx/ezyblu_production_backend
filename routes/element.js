var express = require("express");
const { post } = require("../app");
const helper = require("../helper");
const Element = require("../models/Element");
var router = express.Router();

router.get("/", function (req, res, next) {});

router.post("/create", async function (req, res, next) {
  const element = new Element({
    id: req.body.id,
    name: req.body.name,
    sectionId: req.body.sectionId,
    cellId: req.body.cellId,
    isSection: req.body.isSection,
    actions: req.body.actions,
    formId: req.body.formId,
    type: req.body.type,
    colClass: req.body.colClass,
    sortKey: req.body.sortKey,
    properties: req.body.properties,
    styles: req.body.styles,
    createdTime: helper.getTimestamp(),
    lastUpdatedTime: helper.getTimestamp(),
  });

  try {
    const savedElement = await element.save();
    res.json({ data: savedElement, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/update", async function (req, res, next) {
  try {
    const updatedBody = req.body;
    updatedBody.lastUpdatedTime = helper.getTimestamp();
    const updatedElement = await Element.updateOne(
      { _id: req.body._id },
      { $set: updatedBody }
    );
    res.json({ data: updatedElement, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/delete", async function (req, res, next) {
  try {
    var elementsDelete = [];

    req.body.forEach(function (item) {
      elementsDelete.push(item._id);
    });

    const deletedElements = await Element.deleteMany({
      _id: { $in: elementsDelete },
    });
    res.json({ data: deletedElements, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/move", async function (req, res, next) {
  try {
    var elementsDelete = [];

    req.body.forEach(function (item) {
      elementsDelete.push(item._id);
    });

    const deletedElements = await Element.deleteMany({
      _id: { $in: elementsDelete },
    });
    const addedElements = await Element.insertMany(req.body);
    res.json({ data: addedElements, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/undoOrRedo", async function (req, res, next) {
  try {
    var elementsDelete = [];
    var formId = "";
    req.body.forEach(function (item) {
      elementsDelete.push(item._id);
      formId = item.formId;
    });

    const deletedElements = await Element.deleteMany({ formId: formId });
    const addedElements = await Element.insertMany(req.body);
    res.json({ data: addedElements, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/copy", async function (req, res, next) {
  try {
    var elementsCopied = [];
    req.body.forEach(async function (element) {
      let newElement = new Element({
        id: element.id,
        name: element.name,
        sectionId: element.sectionId,
        cellId: element.cellId,
        isSection: element.isSection,
        actions: element.actions,
        formId: element.formId,
        type: element.type,
        colClass: element.colClass,
        sortKey: element.sortKey,
        properties: element.properties,
        styles: element.styles,
        createdTime: helper.getTimestamp(),
        lastUpdatedTime: helper.getTimestamp(),
      });

      const savedElement = await newElement.save();
      elementsCopied.push(savedElement);
    });

    res.json({ data: elementsCopied, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

module.exports = router;
