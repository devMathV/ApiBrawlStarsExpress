import { Request, Response } from "express"
import * as service from "../services/trios-service"

export const getTrios = async (req:Request, res:Response) =>{
    const response = await service.getTrioService()
    res.status(response.statusCode).json(response.body)
}