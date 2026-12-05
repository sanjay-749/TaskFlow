import 'dotenv/config';
import app from './app.js';
import {prisma} from './config/prisma.js';
const port=Number(process.env.PORT)||5000;if(!process.env.DATABASE_URL)throw new Error('DATABASE_URL is required.');if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32)throw new Error('JWT_SECRET must be at least 32 characters.');
const server=app.listen(port,()=>console.log(`TaskFlow API listening on ${port}`));
async function shutdown(signal){console.log(`${signal}: shutting down`);server.close(async()=>{await prisma.$disconnect();process.exit(0);});setTimeout(()=>process.exit(1),10000).unref();}
process.on('SIGTERM',()=>shutdown('SIGTERM'));process.on('SIGINT',()=>shutdown('SIGINT'));
