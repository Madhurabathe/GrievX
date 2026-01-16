import catchAsyncErrors from '../middlewares/catchAsyncErrors.js'
import Complaint from '../models/complaint.js'
import ErrorHandler from '../utils/errorHandler.js'

// Create a complaint => POST /api/v1/complaints
export const createComplaint = catchAsyncErrors(async (req, res, next) => {
  const { title, category, location, duration, imageUrl } = req.body;
  if (!title || !category || !location) {
    return next(new ErrorHandler('Missing required fields', 400));
  }

  const complaint = await Complaint.create({
    title,
    category,
    location,
    duration,
    imageUrl,
    user: req?.user?._id,
  });

  res.status(201).json({ success: true, complaint });
});

// Get complaints for current user => GET /api/v1/complaints/me
export const getMyComplaints = catchAsyncErrors(async (req, res, next) => {
  const complaints = await Complaint.find({ user: req?.user?._id }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, complaints });
});

// Get all complaints (chief/admin) => GET /api/v1/complaints
export const getAllComplaints = catchAsyncErrors(async (req, res, next) => {
  const complaints = await Complaint.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.status(200).json({ success: true, complaints });
});

// Update complaint status => PUT /api/v1/complaints/:id/status
export const updateComplaintStatus = catchAsyncErrors(async (req, res, next) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return next(new ErrorHandler('Complaint not found', 404));

  const { status } = req.body;
  if (status) complaint.status = status;
  await complaint.save();

  res.status(200).json({ success: true, complaint });
});
