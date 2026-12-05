import {prisma} from '../config/prisma.js';
import {categorySchema} from '../validation/schemas.js';
import {HttpError} from '../utils/httpError.js';
export async function listCategories(req,res){const categories=await prisma.category.findMany({where:{userId:req.user.id},orderBy:{name:'asc'},include:{_count:{select:{tasks:true}}}});res.json({categories});}
export async function createCategory(req,res){const d=categorySchema.parse(req.body);const category=await prisma.category.create({data:{...d,userId:req.user.id}});res.status(201).json({category});}
export async function updateCategory(req,res){const d=categorySchema.parse(req.body);const old=await prisma.category.findFirst({where:{id:req.params.id,userId:req.user.id}});if(!old)throw new HttpError(404,'Category not found.');const category=await prisma.category.update({where:{id:old.id},data:d});res.json({category});}
export async function deleteCategory(req,res){const old=await prisma.category.findFirst({where:{id:req.params.id,userId:req.user.id}});if(!old)throw new HttpError(404,'Category not found.');await prisma.category.delete({where:{id:old.id}});res.json({message:'Category deleted. Tasks are now uncategorized.'});}
