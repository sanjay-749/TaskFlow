import {Router} from 'express';
import {requireAuth} from '../middleware/auth.js';
import {asyncHandler} from '../utils/asyncHandler.js';
import {listTasks,getTask,createTask,updateTask,updateTaskStatus,deleteTask} from '../controllers/taskController.js';
const r=Router();r.use(requireAuth);r.get('/',asyncHandler(listTasks));r.post('/',asyncHandler(createTask));r.get('/:id',asyncHandler(getTask));r.put('/:id',asyncHandler(updateTask));r.patch('/:id/status',asyncHandler(updateTaskStatus));r.delete('/:id',asyncHandler(deleteTask));export default r;
