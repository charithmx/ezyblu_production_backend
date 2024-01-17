var express = require("express");
const { post } = require("../app");
const helper = require("../helper");
var router = express.Router();
const Section = require("../models/Section");

router.get("/", function (req, res, next) {});

router.post("/create", async function (req, res, next) {
  const section = new Section({
    id: req.body.id,
    rowId: req.body.rowId,
    formId: req.body.formId,
    sortKey: req.body.sortKey,
    tempHiglight: req.body.tempHiglight,
    inline: req.body.inline,
    responsiveXs: req.body.responsiveXs,
    responsiveMd: req.body.responsiveMd,
    responsiveLg: req.body.responsiveLg,
    responsiveSm: req.body.responsiveSm,
    sectionRowVerticalAlignment: req.body.sectionRowVerticalAlignment,
    sectionRowHorizontalAlignment: req.body.sectionRowHorizontalAlignment,
    cssStyles: req.body.cssStyles,
    createdTime: helper.getTimestamp(),
    lastUpdatedTime: helper.getTimestamp(),
  });

  try {
    const savedSection = await section.save();
    res.json({ data: savedSection, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/update", async function (req, res, next) {
  try {
    const updatedSectionBody = req.body;
    updatedSectionBody.lastUpdatedTime = helper.getTimestamp();
    const updatedSection = await Section.updateOne(
      { _id: req.body._id },
      { $set: updatedSectionBody }
    );
    res.json({ data: updatedSection, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/delete", async function (req, res, next) {
  try {
    var sectionsDelete = [];

    req.body.forEach(function (item) {
      sectionsDelete.push(item._id);
    });

    const deletedSections = await Section.deleteMany({
      _id: { $in: sectionsDelete },
    });
    res.json({ data: deletedSections, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/move", async function (req, res, next) {
  try {
    var sectionsDelete = [];

    req.body.forEach(function (item) {
      sectionsDelete.push(item._id);
    });

    const deletedSections = await Section.deleteMany({
      _id: { $in: sectionsDelete },
    });
    const addedSections = await Section.insertMany(req.body);
    res.json({ data: addedSections, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/copy", async function (req, res, next) {
  try {
    var sectionsCopied = [];

    req.body.forEach(async function (section) {
      let newSection = new Section({
        id: section.id,
        rowId: section.rowId,
        formId: section.formId,
        sortKey: section.sortKey,
        tempHiglight: section.tempHiglight,
        inline: req.body.inline,
        responsiveXs: section.responsiveXs,
        responsiveMd: section.responsiveMd,
        responsiveLg: section.responsiveLg,
        responsiveSm: section.responsiveSm,
        sectionRowVerticalAlignment: req.body.sectionRowVerticalAlignment,
        sectionRowHorizontalAlignment: req.body.sectionRowHorizontalAlignment,
        cssStyles: req.body.cssStyles,
        createdTime: helper.getTimestamp(),
        lastUpdatedTime: helper.getTimestamp(),
      });

      const savedSection = await newSection.save();
      sectionsCopied.push(savedSection);
    });

    res.json({ data: sectionsCopied, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

module.exports = router;
