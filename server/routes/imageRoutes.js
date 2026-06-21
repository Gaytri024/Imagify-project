import express from 'express'
import { generateImage } from '../controller/imageController'

const imageRouter = express.Router()

imageRouter.post('/generate-image', userAuth, generateImage)

export default imageRouter