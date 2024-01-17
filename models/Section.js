const mongoose = require('mongoose');

const SectionSchema = mongoose.Schema({
  id: String,
  rowId: String,
  formId: String,
  sortKey: Number,
  tempHiglight: Boolean,
  sectionRowVerticalAlignment: String,
  sectionRowHorizontalAlignment: String,
  inline: Boolean,
  responsiveXs: Number,
  responsiveMd: Number,
  responsiveLg: Number,
  responsiveSm: Number,
  sectionRowHorizontalAlignment: String,
  cssStyles: [Object],
  createdTime: String,
  lastUpdatedTime: String,
});

module.exports = mongoose.model('sectionList', SectionSchema)