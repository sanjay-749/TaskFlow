import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {prisma} from '../config/prisma.js';
import {registerSchema,loginSchema} from '../validation/schemas.js';
import {HttpError} from '../utils/httpError.js';
const cookieOpts=()=>({httpOnly:true,secure:process.env.COOKIE_SECURE==='true'||process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:7*86400000});
function setSession(res,id){const token=jwt.sign({},process.env.JWT_SECRET,{subject:id,expiresIn:process.env.JWT_EXPIRES_IN||'7d'});res.cookie('taskflow_token',token,cookieOpts());}
const safeUser=({id,name,email,createdAt})=>({id,name,email,createdAt});
export async function register(req,res){const d=registerSchema.parse(req.body);if(await prisma.user.findUnique({where:{email:d.email}}))throw new HttpError(409,'An account with this email already exists.');const passwordHash=await bcrypt.hash(d.password,12);const user=await prisma.user.create({data:{name:d.name,email:d.email,passwordHash,categories:{create:[{name:'Personal',color:'#8b5cf6'},{name:'Work',color:'#0ea5e9'},{name:'Study',color:'#f59e0b'}]}},select:{id:true,name:true,email:true,createdAt:true}});setSession(res,user.id);res.status(201).json({user});}
export async function login(req,res){const d=loginSchema.parse(req.body);const user=await prisma.user.findUnique({where:{email:d.email}});if(!user||!(await bcrypt.compare(d.password,user.passwordHash)))throw new HttpError(401,'Email or password is incorrect.');setSession(res,user.id);res.json({user:safeUser(user)});}
export function logout(_req,res){res.clearCookie('taskflow_token',{...cookieOpts(),maxAge:undefined});res.json({message:'Signed out.'});}
export function me(req,res){res.json({user:req.user});}
