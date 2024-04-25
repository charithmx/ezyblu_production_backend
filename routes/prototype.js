var express = require("express");
const { post } = require("../app");
const Element = require("../models/Element");
const ProtoType = require("../models/ProtoType");
const Row = require("../models/Row");
const Section = require("../models/Section");
const Tab = require("../models/Tab");
const Project = require("../models/Project");
const prototypeSerivce = require("../services/prototypeService");
var router = express.Router();

router.post("/get", async function(req, res, next) {

    try {
        let protoType = await ProtoType.findOne({ id: req.body.id})
        let formList = [];
        let rowList = [];
        let sectionList = [];
        let elementList = [];
        let tabList = [];

        if(protoType != undefined || protoType != null)
        {
            formList = protoType.formList;
            if(formList.length > 0)
            {
                rowList = await Row.find({ formId: formList[0].id });
                sectionList = await Section.find({formId: formList[0].id});
                elementList = await Element.find({formId: formList[0].id});
                tabList = await Tab.find({formId: formList[0].id});

            }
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
        res.json({ message: err });
    }

});

router.post("/prototypesByProject", async function(req, res, next) {

    try {
        let protoTypes = await ProtoType.find({ projectId: req.body.projectId});
        res.json({
            data: {
                prototypeList: protoTypes
            },
            message: "Success",
        });
    } catch (err) {
        res.json({ message: err });
    }

});

router.post("/getMetaDataToPrototype", async function(req, res, next) {

    try {
        let project = await Project.findOne({id: req.body.projectId});
        let protoTypes = await ProtoType.find({ projectId: req.body.projectId});
        res.json({
            data: {
                prototypeList: protoTypes,
                project: project
            },
            message: "Success",
        });
    } catch (err) {
        res.json({ message: err });
    }

});

router.post("/create", async function(req, res, next) {
    const protoType = new ProtoType({
        id: req.body.id,
        projectId: req.body.projectId,
        formList : req.body.formList,
        name: req.body.name,
    });

    try {
        await prototypeSerivce.saveProtoType(protoType);
        const savedProtoType = await protoType.save();
        res.json({ data: savedProtoType, message: "Success" });
    } catch (err) {
        res.json({ message: err });
    }
});

module.exports = router;