import {Router} from 'express';
import {requireAuth} from '../middleware/auth.js';
import {asyncHandler} from '../utils/asyncHandler.js';
import {listCategories,createCategory,updateCategory,deleteCategory} from '../controllers/categoryController.js';
const r=Router();r.use(requireAuth);r.get('/',asyncHandler(listCategories));r.post('/',asyncHandler(createCategory));r.put('/:id',asyncHandler(updateCategory));r.delete('/:id',asyncHandler(deleteCategory));export default r;
