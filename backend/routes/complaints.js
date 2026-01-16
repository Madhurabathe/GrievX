import express from 'express'
import { createComplaint, getMyComplaints, getAllComplaints, updateComplaintStatus, addRating, sendMessage, addChatMessage, getComplaintById, getPublicStats } from '../controllers/complaintControllers.js'
import { isAuthenticatedUser, authorizedRoles } from '../middlewares/auth.js'

const router = express.Router();

// public stats (no auth required)
router.route('/complaints/stats/public').get(getPublicStats);

// create complaint (citizen)
router.route('/complaints').post(isAuthenticatedUser, createComplaint);

// get my complaints
router.route('/complaints/me').get(isAuthenticatedUser, getMyComplaints);

// admin/chief get all complaints
router.route('/complaints').get(isAuthenticatedUser, authorizedRoles('chief','admin'), getAllComplaints);

// get complaint by ID
router.route('/complaints/:id').get(isAuthenticatedUser, getComplaintById);

// update status
router.route('/complaints/:id/status').put(isAuthenticatedUser, authorizedRoles('chief','admin'), updateComplaintStatus);

// add rating
router.route('/complaints/:id/rating').put(isAuthenticatedUser, addRating);

// send message
router.route('/complaints/:id/message').put(isAuthenticatedUser, sendMessage);

// add chat message
router.route('/complaints/:id/chat').post(isAuthenticatedUser, addChatMessage);

export default router;
