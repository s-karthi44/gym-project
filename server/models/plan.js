import mongoose from 'mongoose';

const planSchema = new mongoose.Schema({
  name: String,
  price: String,
  features: [String]
});

const Plan = mongoose.model('Plan', planSchema);
export default Plan;
