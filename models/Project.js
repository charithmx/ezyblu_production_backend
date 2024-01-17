const mongoose = require('mongoose');

const ProjectSchema = mongoose.Schema({
    id: String,
    name: String,
    documentUrl: String,
    groups: {
        type: [Object],
        default: [],
      },
})

module.exports = mongoose.model('projectList', ProjectSchema)