import express from 'express';
import { getTasks, createTask, updateTask, deleteTask, getTaskAnalytics } from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect); // All task routes are protected
router.route('/').get(getTasks).post(createTask);
router.route('/analytics').get(getTaskAnalytics);
router.route('/:id').put(updateTask).delete(deleteTask);

export default router;
