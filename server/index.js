import 'dotenv/config';import express from 'express';import cors from 'cors';import helmet from 'helmet';import compression from 'compression';import projects from './routes/projects.js';import services from './routes/services.js';import availability from './routes/availability.js';import enquiries from './routes/enquiries.js';import admin from './routes/admin.js';import {errorHandler} from './middleware/errorHandler.js';
const app=express();const port=process.env.PORT||5000;
app.use(helmet({crossOriginResourcePolicy:false}));app.use(compression());app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5173'}));app.use(express.json({limit:'1mb'}));
app.use('/api/projects',projects);app.use('/api/services',services);app.use('/api/availability',availability);app.use('/api/enquiries',enquiries);app.use('/api/admin',admin);
app.use(errorHandler);app.listen(port,()=>console.log(`Nuru Studio API listening on http://localhost:${port}`));
