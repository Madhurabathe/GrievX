import catchAsyncErrors from '../middlewares/catchAsyncErrors.js'
import Complaint from '../models/complaint.js'
import User from '../models/user.js'
import ErrorHandler from '../utils/errorHandler.js'
import sendEmail from '../utils/sendEmail.js'

// Create a complaint => POST /api/v1/complaints
export const createComplaint = catchAsyncErrors(async (req, res, next) => {
  const { title, description, category, location, duration, imageUrl } = req.body;
  
  const complaint = await Complaint.create({
    title,
    description,
    category,
    location,
    duration,
    imageUrl,
    user: req?.user?._id,
  });

  // Send email with complaint ID
  const user = await User.findById(req?.user?._id);
  if (user && user.email) {
    const emailMessage = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Complaint Registered Successfully</h2>
        <p>Dear ${user.name},</p>
        <p>Your complaint has been registered successfully. Please use the following ID to track your complaint:</p>
        <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin: 0; color: #1f2937;">Complaint ID: <span style="color: #2563eb;">${complaint.complaintId}</span></h3>
        </div>
        <p><strong>Title:</strong> ${complaint.title}</p>
        <p><strong>Category:</strong> ${complaint.category}</p>
        <p><strong>Status:</strong> ${complaint.status}</p>
        <p>You can track your complaint status using this ID on our platform.</p>
        <p>Thank you for using GrievX.</p>
      </div>
    `;
    
    try {
      await sendEmail({
        email: user.email,
        subject: `Complaint Registered - ${complaint.complaintId}`,
        message: emailMessage,
      });
    } catch (err) {
      console.error('Email sending failed:', err);
    }
  }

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
  const complaint = await Complaint.findById(req.params.id).populate('user', 'name email');
  if (!complaint) return next(new ErrorHandler('Complaint not found', 404));

  const { status } = req.body;
  const oldStatus = complaint.status;
  
  if (status) complaint.status = status;
  await complaint.save();

  // Send email when complaint is resolved
  if (status === 'Resolved' && oldStatus !== 'Resolved' && complaint.user && complaint.user.email) {
    const emailMessage = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #10b981;">Complaint Resolved</h2>
        <p>Dear ${complaint.user.name},</p>
        <p>We are pleased to inform you that your complaint has been resolved.</p>
        <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin: 0; color: #1f2937;">Complaint ID: <span style="color: #2563eb;">${complaint.complaintId}</span></h3>
          <p style="margin: 10px 0 0 0;"><strong>Title:</strong> ${complaint.title}</p>
          <p style="margin: 5px 0 0 0;"><strong>Status:</strong> <span style="color: #10b981;">Resolved</span></p>
        </div>
        <p>Thank you for using GrievX. We hope the issue has been resolved to your satisfaction.</p>
        <p>If you have any further concerns, please feel free to submit a new complaint.</p>
      </div>
    `;
    
    try {
      await sendEmail({
        email: complaint.user.email,
        subject: `Complaint Resolved - ${complaint.complaintId}`,
        message: emailMessage,
      });
    } catch (err) {
      console.error('Email sending failed:', err);
    }
  }

  res.status(200).json({ success: true, complaint });
});

// Add rating to complaint => PUT /api/v1/complaints/:id/rating
export const addRating = catchAsyncErrors(async (req, res, next) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return next(new ErrorHandler('Complaint not found', 404));

  complaint.rating = req.body.rating;
  await complaint.save();

  res.status(200).json({ success: true, complaint });
});

// Send message to chief => PUT /api/v1/complaints/:id/message
export const sendMessage = catchAsyncErrors(async (req, res, next) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return next(new ErrorHandler('Complaint not found', 404));

  complaint.message = req.body.message;
  await complaint.save();

  res.status(200).json({ success: true, complaint });
});

// Add chat message => POST /api/v1/complaints/:id/chat
export const addChatMessage = catchAsyncErrors(async (req, res, next) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return next(new ErrorHandler('Complaint not found', 404));

  const { message, sender } = req.body;
  complaint.chat.push({ sender, message, timestamp: new Date() });
  await complaint.save();

  res.status(200).json({ success: true, complaint });
});

// Get complaint by ID => GET /api/v1/complaints/:id
export const getComplaintById = catchAsyncErrors(async (req, res, next) => {
  const complaint = await Complaint.findById(req.params.id).populate('user', 'name email');
  if (!complaint) return next(new ErrorHandler('Complaint not found', 404));

  res.status(200).json({ success: true, complaint });
});

// Get public stats => GET /api/v1/complaints/stats/public
export const getPublicStats = catchAsyncErrors(async (req, res, next) => {
  const complaints = await Complaint.find();
  console.log('Public stats - Total complaints found:', complaints.length);
  const total = complaints.length;
  const resolved = complaints.filter(c => c.status === 'Resolved').length;
  const active = complaints.filter(c => c.status !== 'Resolved').length;
  const citizens = new Set(complaints.map(c => c.user?.toString()).filter(Boolean)).size;
  const stats = { total, resolved, active, citizens };
  console.log('Public stats response:', stats);
  res.status(200).json({ success: true, stats });
});
