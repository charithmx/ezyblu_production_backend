var express = require("express");
const {
    post
} = require("../app");
const Element = require("../models/Element");
var router = express.Router();
const helper = require("../helper");
const Form = require("../models/Form");
const Row = require("../models/Row");
const Section = require("../models/Section");
const Tab = require("../models/Tab");
const formFileCreateService = require("../services/formDownloadService");
const formServices = require("../services/formServices");

router.post("/", async function (req, res, next) {
    const form = new Form({
        id: req.body.id,
    });

    try {
        let form = await Form.findOne({
            id: req.body.id
        })
        let rowList = [];
        let sectionList = [];
        let elementList = [];
        let tabList = [];
        if (form != undefined || form != null) {
            rowList = await Row.find({
                formId: req.body.id
            });
            sectionList = await Section.find({
                formId: req.body.id
            });
            elementList = await Element.find({
                formId: req.body.id
            });
            tabList = await Tab.find({
                formId: req.body.id
            });
        }
        res.json({
            data: {
                form: form,
                rowList: rowList,
                sectionList: sectionList,
                elementList: elementList,
                tabList: tabList,
            },
            message: "Success",
        });
    } catch (err) {
        res.json({
            message: err
        });
    }
});

router.post("/find", async function (req, res, next) {
    const form = new Form({
        id: req.body.id,
    });

    try {
        let form = await Form.findOne({
            id: req.body.id
        })
        let rowList = [];
        let sectionList = [];
        let elementList = [];
        let tabList = [];

        if (form != undefined || form != null) {
            rowList = await Row.find({
                formId: req.body.id
            });
            sectionList = await Section.find({
                formId: req.body.id
            });
            elementList = await Element.find({
                formId: req.body.id
            });
            tabList = await Tab.find({
                formId: req.body.id
            });
        }

        res.json({
            data: {
                rowList: rowList,
                sectionList: sectionList,
                elementList: elementList,
                tabList: tabList,
            },
            message: "Success",
        });
    } catch (err) {
        res.json({
            message: err
        });
    }
});

router.post("/findByProjectId", async function (req, res, next) {
    let projectId = req.body.projectId;
    let type = req.body.type;

    try {
        let formList = await Form.find({
            projectId: projectId,
            type: type
        });

        res.json({
            data: {
                formList: formList,
            },
            message: "Success",
        });
    } catch (err) {
        res.json({
            message: err
        });
    }
});

router.post("/elements/:id", async function (req, res, next) {
    const id = req.params.id;

    try {
        let rowList = [];
        let sectionList = [];
        let elementList = [];

        rowList = await Row.find({
            formId: id
        });

        for (let index = 0; index < rowList.length; index++) {
            const row = rowList[index];
            const sectionListByRowId = await Section.find({
                rowId: row.id,
                formId: id,
            });
            sectionList = sectionList.concat(sectionListByRowId);
        }

        for (let i = 0; i < sectionList.length; i++) {
            const section = sectionList[i];
            const elementListBySectionId = await Element.find({
                sectionId: section.id,
                formId: id,
            });
            elementList = elementList.concat(elementListBySectionId);
            console.log(elementList);
        }


        res.json({
            data: {
                elementList: elementList
            },
            message: "Success",
        });
    } catch (err) {
        res.json({
            message: err || "Unsuccess "
        });
    }
});

router.post("/id", async function (req, res, next) {
    const form = new Form({
      id: req.body.id,
      projectId: req.body.projectId,
      name: req.body.name,
      type: req.body.type,
      modalAttribute: req.body.modalAttribute,
      alertAttribute: req.body.alertAttribute,
      cssStyles: req.body.cssStyles,
      createdTime: req.body.createdTime,
      lastUpdatedTime: req.body.lastUpdatedTime,
    });

    try {
        let formList = await Form.find({
            projectId: form.projectId
        });
        let rowList = [];
        let sectionList = [];
        let elementList = [];
        let tabList = [];

        rowList = await Row.find({
            formId: form.id
        });

        for (let index = 0; index < rowList.length; index++) {
            const row = rowList[index];
            const sectionListByRowId = await Section.find({
                rowId: row.id,
                formId: form.id,
            });
            sectionList = sectionList.concat(sectionListByRowId);
        }

        for (let i = 0; i < sectionList.length; i++) {
            const section = sectionList[i];
            const elementListBySectionId = await Element.find({
                sectionId: section.id,
                formId: form.id,
            });
            elementList = elementList.concat(elementListBySectionId);
        }

        for (let i = 0; i < elementList.length; i++) {
            const element = elementList[i];
            const tabListByElementId = await Tab.find({
                elementId: element.id,
                formId: form.id,
            });
            tabList = tabList.concat(tabListByElementId);
        }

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
    } catch (err) {
        res.json({
            message: err
        });
    }
});

router.post("/create", async function (req, res, next) {
    const form = new Form({
      id: req.body.id,
      projectId: req.body.projectId,
      groupId: req.body.groupId, 
      name: req.body.name,
      type: req.body.type,
      modalAttribute: req.body.modalAttribute,
      alertAttribute: req.body.alertAttribute,
      createBy: req.body.createBy,
      saveAs: req.body.saveAs,
      cssStyles: req.body.cssStyles,
      createdTime: helper.getTimestamp(),
      lastUpdatedTime: helper.getTimestamp(),
    });

    try {
        await formServices.saveForm(form);
        const savedForm = await form.save();
        res.json({
            data: savedForm,
            message: "Success"
        });
    } catch (err) {
        res.json({
            message: err
        });
    }
});

router.post("/update", async function (req, res, next) {
    try {
        await formServices.updateForm(req.body);
        const updatedFormBody = req.body
        updatedFormBody.lastUpdatedTime = helper.getTimestamp();

        const updatedForm = await Form.updateOne(
          {
            _id: req.body._id,
          },
          {
            $set: updatedFormBody,
          }
        );
        res.json({
            data: updatedForm,
            message: "Success"
        });
    } catch (err) {
        res.json({
            message: err
        });
    }
});

router.delete("/delete/:id", async function (req, res, next) {
    const id = req.params.id;

    try {
        const deletedForm = await Form.deleteOne({
            id: id
        });
        const deletedRows = await Row.deleteMany({
            formId: id
        });
        const deletedSections = await Section.deleteMany({
            formId: id
        });
        const deletedElements = await Element.deleteMany({
            formId: id
        });
        const deletedTabs = await Tab.deleteMany({
            formId: id
        });

        await formServices.deleteForm(id);

        res.json({
            data: deletedForm,
            message: "Success"
        });
    } catch (err) {
        res.json({
            message: err
        });
    }
});

router.post("/copy", async function (req, res, next) {
    try {
        const form = new Form({
          id: req.body.id,
          projectId: req.body.projectId,
          groupId: req.body.groupId,
          name: req.body.name,
          type: req.body.type,
          modalAttribute: req.body.modalAttribute,
          alertAttribute: req.body.alertAttribute,
          cssStyles: req.body.cssStyles,
          createdTime: helper.getTimestamp(),
          lastUpdatedTime: helper.getTimestamp(),
        });

        const copiedForm = await form.save();
        res.json({
            data: copiedForm,
            message: "Success"
        });
    } catch (err) {
        res.json({
            message: err
        });
    }
});

router.post("/saveAs", async function (req, res, next) {
    try {
        console.log(req.body)

        const form = new Form({
          id: req.body.form.id,
          projectId: req.body.form.projectId,
          groupId: req.body.saveAs === "user" ? req.body.form.groupId : "",
          name: req.body.form.name,
          type: req.body.form.type,
          modalAttribute: req.body.form.modalAttribute,
          alertAttribute: req.body.form.alertAttribute,
          createBy: req.body.createBy,
          saveAs: req.body.saveAs,
          cssStyles: req.body.form.cssStyles,
          createdTime: helper.getTimestamp(),
          lastUpdatedTime: helper.getTimestamp(),
        });

        const copiedForm = await form.save();
        res.json({
            data: copiedForm,
            message: "Success"
        });
    } catch (err) {
        res.json({
            message: err
        });
    }
});


router.post("/downloadCreate", async function (req, res, next) {
    try {
        const filePath = await formFileCreateService.formFileCreate(req.body.name, req.body.body);
        res.json({
            data: filePath,
            message: "Success"
        });
    } catch (err) {
        res.json({
            message: err
        });
    }
});


router.get("/details/:id", async function (req, res) {
    const id = req.params.id;
    try {
        let form = await Form.find({
            id: id
        })
        res.json({
            data: form,
            message: "Success"
        });

    } catch (err) {
        res.json({
            message: err,
            data: {
                data: "Fail"
            }
        });
    }
})

module.exports = router;