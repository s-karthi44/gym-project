import mongoose from 'mongoose';

const classSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String
});

const Class = mongoose.model('Class', classSchema);
export default Class;
