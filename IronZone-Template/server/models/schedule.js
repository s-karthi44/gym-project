import mongoose from 'mongoose';

const scheduleSchema = new mongoose.Schema({
  day: String,
  class: String,
  time: String
});

const Schedule = mongoose.model('Schedule', scheduleSchema);
export default Schedule;
