var express = require("express");
var router = express.Router();
const userSerivce = require("../services/userServices");
const Form = require("../models/Form");
const Row = require("../models/Row");
const Section = require("../models/Section");
const Element = require("../models/Element");
const Tab = require("../models/Tab");
const Project = require("../models/Project");
const Template = require("../models/Template");
/* GET users listing. */

router.post("/auth", async function (req, res, next) {
  const user = {
    userName: req.body.userName,
    token: req.body.token,
  };

  try {
    const { data } = await userSerivce.getUser(req.body.userName);
    if (!data || data.length == 0 || !req.body.token) {
      res.json({ data: null, message: "Not valid login1" });
      return;
    }

    if (data && data[0].token_id != req.body.token) {
      res.json({ data: null, message: "Not valid login2" });
      return;
    }

    let project = new Project({
      id: data[0].project_id,
      name: data[0].project_name,
      documentUrl: data[0].project_document_url,
    });

    let form = new Form({
      id: data[0].form_id,
      projectId: data[0].project_id,
      name: data[0].form_name,
      type: "form",
      status: true,
      saveAs:"user",
      createBy:"user",
      groupId:""
    });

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

    const authUser = {
      userName: data[0].username,
      selectedProjectId: searchedProject.id,
      selectedFormId: searchForm.id,
      authToken: "",
      userRoleId: data[0].user_role,
    };

    res.json({ data: authUser, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

module.exports = router;
