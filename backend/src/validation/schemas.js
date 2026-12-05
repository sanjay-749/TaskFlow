import {z} from 'zod';
export const registerSchema=z.object({name:z.string().trim().min(2).max(80),email:z.string().trim().email().max(255).transform(v=>v.toLowerCase()),password:z.string().min(8).max(72)});
export const loginSchema=z.object({email:z.string().trim().email().max(255).transform(v=>v.toLowerCase()),password:z.string().min(1).max(72)});
export const taskSchema=z.object({title:z.string().trim().min(1).max(120),description:z.string().trim().max(2000).nullable().optional(),priority:z.enum(['LOW','MEDIUM','HIGH']).default('MEDIUM'),status:z.enum(['PENDING','COMPLETED']).optional(),dueDate:z.string().datetime().nullable().optional(),categoryId:z.string().cuid().nullable().optional()});
export const categorySchema=z.object({name:z.string().trim().min(1).max(40),color:z.string().regex(/^#[0-9A-Fa-f]{6}$/).default('#64748b')});
