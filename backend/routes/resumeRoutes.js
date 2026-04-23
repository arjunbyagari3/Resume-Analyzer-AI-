

import express from 'express';

import upload from '../middleware/upload.js'

import { uploadResume } from '../controllers/resumeController.js'

import { getResumes } from '../controllers/resumeController.js'


const router = express.Router();

router.post('/upload',upload.single('resume'),uploadResume)

router.get('/history',getResumes)

export default router;

