import jwt from 'jsonwebtoken';
import {prisma} from '../config/prisma.js';
import {HttpError} from '../utils/httpError.js';
export async function requireAuth(req,_res,next){try{const token=req.cookies?.taskflow_token||req.headers.authorization?.replace(/^Bearer\\s+/i,'');if(!token)throw new HttpError(401,'Please sign in to continue.');const payload=jwt.verify(token,process.env.JWT_SECRET);const user=await prisma.user.findUnique({where:{id:payload.sub},select:{id:true,name:true,email:true,createdAt:true}});if(!user)throw new HttpError(401,'Session is no longer valid.');req.user=user;next();}catch(e){next(e instanceof HttpError?e:new HttpError(401,'Invalid or expired session.'));}}
