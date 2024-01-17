const mongoose = require('mongoose');

const RowSchema = mongoose.Schema({
  id: String,
  type: String,
  formId: String,
  tabId: String,
  sortKey: Number,
  rowHighlight: Boolean,
  verticalAlign: String,
  horizontalAlign: String,
  height: String,
  cssStyles: [Object],
  remark1: String,
  remark2: String,
  remark3: String,
  remark4: String,
  createdTime: String,
  lastUpdatedTime: String,
});

module.exports = mongoose.model('rowList', RowSchema)