var express = require("express");
const { uuid } = require("uuidv4");
var router = express.Router();
const helper = require("../helper");
const Form = require("../models/Form");
const Row = require("../models/Row");
const Section = require("../models/Section");
const Element = require("../models/Element");
const Tab = require("../models/Tab");
const Project = require("../models/Project");
const Template = require("../models/Template");
const userSerivce = require("../services/userServices");

router.post("/user", async function (req, res, next) {
  try {
    const { data } = await userSerivce.getProjectsByUser(req.body.userName);

    if (!data || data.length == 0) {
      res.json({ data: null, message: "No Projects" });
      return;
    }
    const projectList = await Project.find({ id: { $in: data } });
    res.json({ data: projectList, message: "Success" });
    // const { forms } = await userSerivce.getFormsByUser(req.body.userName, data);
    // const formList = await Form.find({"id" : { $in : forms}});
    // const formList = await Form.find({ $or: [ {"id" : { $in : forms}}, { createBy: req.body.userName }, { saveAs: 'template' } ] });
    // res.json({ data: { projectList : projectList , formList : formList}, message: "Success" });
  } catch (error) {
    res.json({ message: error });
  }
});

router.post("/forms", async function (req, res, next) {
  try {
    const { data } = await userSerivce.getFormsByProjectsAndUser(
      req.body.userName,
      req.body.id
    );

    if (!data || data.length == 0) {
      res.json({ data: null, message: "No Projects" });
      return;
    }

    //   const formList = await Form.find({"id" : { $in : data}});
    const formList = await Form.find({
      $or: [
        { id: { $in: data } },
        { saveAs: "template" },
        {
          $and: [
            { projectId: req.body.id },
            { createBy: req.body.userName },
          ]
        }
      ],      
    });
    res.json({ data: formList, message: "Success" });
  } catch (error) {
    res.json({ message: error });
  }
});

router.post("/id", async function (req, res, next) {
  try {
    let formList = [];
    let rowList = [];
    let sectionList = [];
    let elementList = [];
    let tabList = [];
    if (req.body.formId) {
      let form = await Form.findOne({ id: req.body.formId });
      if (form != undefined || form != null) {
        rowList = await Row.find({ formId: form.id });
        sectionList = await Section.find({ formId: form.id });
        elementList = await Element.find({ formId: form.id });
        tabList = await Tab.find({ formId: form.id });
      }
    }

    const { data } = await userSerivce.getFormsByProjectsAndUser(
      req.body.userName,
      req.body.projectId
    );

    formList = await Form.find({
      $or: [
        { id: { $in: data } },
        { saveAs: "template" },
        {
          $and: [
            //y { projectId: req.body.projectId },
            { createBy: req.body.userName },
          ]
        }
      ],
    });

    res.json({
      data: {
        formList: formList,
        rowList: rowList,
        sectionList: sectionList,
        elementList: elementList,
        tabList: tabList,
      },
      message: "Success",
    });
  } catch (error) {
    res.json({ message: error });
  }
});

router.post("/create", async function (req, res, next) {
  let project = new Project({
    id: req.body.projectId,
    name: req.body.projectName,
  });

  let form = new Form({
    id: req.body.formId,
    projectId: req.body.projectId,
    name: req.body.formName,
    type: req.body.type,
    modalAttribute: req.body.modalAttribute,
    alertAttribute: req.body.alertAttribute,
    createdTime: helper.getTimestamp(),
    lastUpdatedTime: helper.getTimestamp(),
  });

  try {
    let searchedProject = await Project.findOne({ id: project.id });
    if (searchedProject === undefined || searchedProject === null) {
      searchedProject = await project.save();

      // let templateList = await Template.find(); //get all template List
      // if (!(templateList === undefined || templateList === null)) {

      //     //saving Login form -- start
      //     let loginForm = new Form({
      //         id: uuid(),
      //         projectId: project.id,
      //         name: 'Login-Page',
      //         type: 'form',
      //         modalAttribute: {},
      //         alertAttribute: {},
      //     })

      //     saveLoginForm = await loginForm.save();
      //     //saving Login form -- end

      //     //get template list first template -- start

      //     let rowList = templateList[0].rowList;
      //     let sectionList = templateList[0].sectionList;
      //     let elementList = templateList[0].elementList;
      //     let tabList = templateList[0].tabList;

      //     //get template list first template -- end

      //     //replace form id -- start

      //     rowList.forEach((element) => {
      //         element.formId = loginForm.id;
      //     })
      //     sectionList.forEach((element) => {
      //         element.formId = loginForm.id;
      //     })
      //     elementList.forEach((element) => {
      //         element.formId = loginForm.id;
      //     })
      //     tabList.forEach((element) => {
      //         element.formId = loginForm.id;
      //     })

      //     //replace form id -- end

      //     //save content login form -- start

      //     await Row.insertMany(rowList);
      //     await Section.insertMany(sectionList);
      //     await Element.insertMany(elementList);
      //     await Tab.insertMany(tabList);

      //     //save content login form -- end

      // }
    }

    let searchForm = await Form.findOne({ id: form.id });
    if (searchForm === undefined || searchForm === null) {
      form.projectId = searchedProject.id;
      form.name = form.name !== "" ? form.name : "Form";
      searchForm = await form.save();
    }

    res.json({
      data: {
        selectedProject: searchedProject,
        selectedForm: searchForm,
      },
      message: "Success",
    });
  } catch (err) {
    res.json({ message: err });
  }
});

router.post("/update", async function(req, res, next) {
  try {
      const updatedElement = await Project.updateOne({ _id: req.body._id }, { $set: req.body });
      res.json({ data: updatedElement, message: "Success" });
  } catch (err) {
      res.json({ message: err });
  }
});

module.exports = router;
