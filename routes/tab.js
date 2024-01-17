var express = require("express");
const { post } = require("../app");
const helper = require("../helper");
const Tab = require("../models/Tab");
var router = express.Router();

router.get("/", function (req, res, next) {
  
});

router.post("/create", async function (req, res, next) {
  const tab = new Tab({
    id: req.body.id,
    elementId: req.body.elementId,
    formId: req.body.formId,
    name: req.body.name,
    properties: req.body.properties,
    styles: req.body.styles,
    isDropDownTab: req.body.isDropDownTab,
    isMain: req.body.isMain,
    pairedKey: req.body.pairedKey,
    tabGroupTitle: req.body.tabGroupTitle,
    display: req.body.display,
    createdTime: helper.getTimestamp(),
    lastUpdatedTime: helper.getTimestamp(),
  });

  try {
    const savedTab = await tab.save();
    res.json({ data: savedTab, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/update", async function (req, res, next) {
  try {
    const updatedTabBody = req.body
    updatedTabBody.lastUpdatedTime = helper.getTimestamp();
    const updatedTab = await Tab.updateOne(
      { _id: req.body._id },
      { $set: updatedTabBody }
    );
    res.json({ data: updatedTab, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/delete", async function (req, res, next) {
  try {
    var tabsDelete = [];

    req.body.forEach(function (item) {
      tabsDelete.push(item._id);
    });

    const deletedTabs = await Tab.deleteMany({ _id: { $in: tabsDelete } });
    res.json({ data: deletedTabs, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/copy", async function (req, res, next) {
  try {
    var tabsCopied = [];

    req.body.forEach( async function (tab) {
      let newTab = new Tab({
        id: tab.id,
        elementId: tab.elementId,
        formId: tab.formId,
        name: tab.name,
        properties: tab.properties,
        styles: tab.styles,
        isDropDownTab: tab.isDropDownTab,
        isMain: tab.isMain,
        pairedKey: tab.pairedKey,
        tabGroupTitle: req.body.tabGroupTitle,
        display: req.body.display,
        createdTime: helper.getTimestamp(),
        lastUpdatedTime: helper.getTimestamp(),
      });

      const savedTab = await newTab.save();
      tabsCopied.push(savedTab);
    });

    res.json({ data: tabsCopied, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

module.exports = router;
