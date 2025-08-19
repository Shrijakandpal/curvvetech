import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  type: { type: String, required: true },
  status: { type: String, default: 'OFF' }, 
  active: { type: Boolean, default: true },
  last_active_at: { type: Date, default:  Date.now }, 
  createdAt: { type: Date, default: Date.now },
});

const Device = mongoose.model('Device', deviceSchema);
export default Device;
