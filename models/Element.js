const mongoose = require('mongoose');

const ElementSchema = mongoose.Schema({
  id: String,
  name: String,
  sectionId: String,
  cellId: String,
  isSection: Boolean,
  actions: [Object],
  formId: String,
  type: String,
  colClass: String,
  sortKey: Number,
  properties: Object,
  styles: Object,
  createdTime: String,
  lastUpdatedTime: String,
});

module.exports = mongoose.model('elementList', ElementSchema)