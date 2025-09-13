import express from  'express'
import upload from '../middlewares/multer.js';
import { addSong,listSong,removeSonge } from "../controllers/songControllers.js"

const songRouter = express.Router()

songRouter.post('/add',upload.fields([{name:'image',maxCount:1},{name:'audio',maxCount:1}]),addSong);

songRouter.get('/list',listSong);

songRouter.post('/remove',removeSonge);

export default songRouter