const mongoose = require('mongoose');

const VolunteerTaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  postedBy: String,
  status: String,
  assignedTo: String
});

module.exports = mongoose.model('VolunteerTask', VolunteerTaskSchema);