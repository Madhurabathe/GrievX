import express from 'express'
import { createComplaint, getMyComplaints, getAllComplaints, updateComplaintStatus } from '../controllers/complaintControllers.js'
import { isAuthenticatedUser, authorizedRoles } from '../middlewares/auth.js'

const router = express.Router();

// create complaint (citizen)
router.route('/complaints').post(isAuthenticatedUser, createComplaint);

// get my complaints
router.route('/complaints/me').get(isAuthenticatedUser, getMyComplaints);

// admin/chief get all complaints
router.route('/complaints').get(isAuthenticatedUser, authorizedRoles('chief','admin'), getAllComplaints);

// update status
router.route('/complaints/:id/status').put(isAuthenticatedUser, authorizedRoles('chief','admin'), updateComplaintStatus);

export default router;
