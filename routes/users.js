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

    for (let i = 0; i < data.length; i++) {
      if (data && data[i].token_id == req.body.token) {
        break;
      }
      if(i==data.length-1){
        res.json({ data: null, message: "Not valid login2" });
        return;
      } 
    }  

//y
    for (let i = 0; i < data.length; i++) {
      let searchedProject = await Project.findOne({ id: data[i].project_id });

      if(searchedProject === undefined || searchedProject === null) {
        let project = new Project({
          id: data[i].project_id,
          name: data[i].project_name,
          documentUrl: data[i].project_document_url,
        });
        searchedProject = await project.save();
      }

      let searchForm = await Form.findOne({ id: data[i].form_id });
      if(searchForm === undefined || searchForm === null) {
        let form = new Form({
          id: data[i].form_id,
          projectId: data[i].project_id,
          name: data[i].form_name,
          type: "form",
          status: true,
          saveAs:"user",
          createBy:"user",
          groupId:""
        });

        form.projectId = searchedProject.id;
        form.name = form.name !== "" ? form.name : "Form";
        searchForm = await form.save();
      }

    }

    

    

    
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
    
    const authUser = {
      userName: data[0].username,
      selectedProjectId: data[0].project_id,
      selectedFormId: data[0].form_id,
      authToken: "",
      userRoleId: data[0].user_role,
    };

    res.json({ data: authUser, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

module.exports = router;
