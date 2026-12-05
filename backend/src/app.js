import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import {errorHandler,notFound} from './middleware/errorHandler.js';

const app=express();
const origins=(process.env.CLIENT_URL||'http://localhost:5173').split(',').map(s=>s.trim());
app.disable('x-powered-by');
app.use(helmet({crossOriginResourcePolicy:{policy:'cross-origin'}}));
app.use(cors({origin(origin,cb){if(!origin||origins.includes(origin))return cb(null,true);return cb(new Error('Origin is not allowed by CORS.'));},credentials:true}));
app.use(express.json({limit:'20kb'}));
app.use(cookieParser());
app.use('/api/auth',rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:'draft-8',legacyHeaders:false}));
app.get('/api/health',(_req,res)=>res.json({status:'ok',service:'taskflow-api'}));
app.use('/api/auth',authRoutes);
app.use('/api/tasks',taskRoutes);
app.use('/api/categories',categoryRoutes);
app.use('/api/dashboard',dashboardRoutes);

if(process.env.NODE_ENV==='production'){
  const here=path.dirname(fileURLToPath(import.meta.url));
  const dist=path.resolve(here,'../../frontend/dist');
  app.use(express.static(dist));
  app.use((req,res,next)=>{
    if(req.path==='/api'||req.path.startsWith('/api/'))return next();
    return res.sendFile(path.join(dist,'index.html'));
  });
}
app.use(notFound);
app.use(errorHandler);
export default app;
