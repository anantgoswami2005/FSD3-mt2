import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: 1000,
    },
    reportType: {
      type: String,
      required: true,
      enum: ['Lost', 'Found'],
    },
    category: {
      type: String,
      required: true,
      enum: ['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      maxlength: 200,
    },
    reportDate: {
      type: Date,
      required: [true, 'Report date is required'],
    },
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      maxlength: 100,
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      trim: true,
      maxlength: 50,
    },
    contactEmail: {
      type: String,
      required: [true, 'Contact email is required'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    status: {
      type: String,
      enum: ['Open', 'Claimed', 'Returned'],
      default: 'Open',
    },
  },
  { timestamps: true, collection: 'items' }
);

export default mongoose.model('Item', itemSchema);
