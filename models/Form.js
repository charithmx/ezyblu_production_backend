const mongoose = require('mongoose');

const FormSchema = mongoose.Schema({
  id: String,
  projectId: String,
  groupId: String,
  name: String,
  type: String,
  createBy: String,
  saveAs: String,
  status: Boolean,
  modalAttribute: Object,
  alertAttribute: Object,
  cssStyles: [Object],
  createdTime: String,
  lastUpdatedTime: String,
});

module.exports = mongoose.model('formList', FormSchema)