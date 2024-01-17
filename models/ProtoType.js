const mongoose = require('mongoose');
const Form = require('./Form');

const ProtoTypeSchema = mongoose.Schema({
    id: String,
    projectId: String,
    formList : [Object],
    name: String,
})

module.exports = mongoose.model('protoTypeList', ProtoTypeSchema)