import { Request, Response } from 'express';
import * as service from '../services/brawlers-service';
import { StatisticsModel } from '../models/statistics-model';


export const getBrawlers = async (req:Request, res:Response)=>{

    const httpResponse = await service.getBrawlerService()

    res.status(httpResponse.statusCode).json(httpResponse.body)
};

export const getBrawlerByName = async (req:Request, res:Response)=>{
    const name = String(req.params.name)
    const httpResponse = await service.getBrawlerByNameService(name);
    
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const postBrawler = async (req:Request, res:Response)=>{
    const bodyValue = req.body
    const httpResponse = await service.createBrawlerService(bodyValue)

    if(httpResponse){
        res.status(httpResponse.statusCode).json(httpResponse.body);
    }
}

export const deleteBrawler = async (req:Request, res:Response) =>{
    const name = String(req.params.name)
    const httpResponse = await service.deleteBrawlerService(name);

    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const updateBrawler = async (req:Request, res:Response) =>{
    const name = String(req.params.name)
    const bodyValue:StatisticsModel = req.body;
    const httpResponse = await service.updateBrawlersService(name, bodyValue);
    res.status(httpResponse.statusCode).json(httpResponse.body);
}