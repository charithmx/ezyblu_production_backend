const mongoose = require('mongoose');

const TemplateSchema = mongoose.Schema({
    name: String,
    rowList: [Object],
    sectionList: [Object],
    elementList: [Object],
    tabList: [Object],
})

module.exports = mongoose.model('templatelists', TemplateSchema)