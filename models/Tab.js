const mongoose = require('mongoose');

const TabSchema = mongoose.Schema({
  id: String,
  elementId: String,
  formId: String,
  name: String,
  properties: Object,
  styles: Object,
  isDropDownTab: Boolean,
  isMain: Boolean,
  pairedKey: String,
  tabGroupTitle: String,
  display: Boolean,
  createdTime: String,
  lastUpdatedTime: String,
});

module.exports = mongoose.model('tabList', TabSchema)