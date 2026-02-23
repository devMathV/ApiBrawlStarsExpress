import { BrawlerModel } from "../models/brawler-model";
import * as BrawlerRepository from "../repositories/brawlers-repository";
import * as HttpResponse from "../utils/http-helper";
import { StatisticsModel } from "../models/statistics-model";

export const getBrawlerService = async () => {
    
    const data = await BrawlerRepository.findAllBrawlers();
    let response = null

    if(data){
        response = await HttpResponse.ok(data)
    } else {
        response = await HttpResponse.noContent()
        
    }

    return response;
}


export const getBrawlerByNameService = async (name:string) =>{
    const data = await BrawlerRepository.findBrawlerByName(name);
    let response = null;

    if(data){
        response = await HttpResponse.ok(data);
    } else{
        response = await HttpResponse.noContent();
    }

    return response;
};

export const createBrawlerService = async (brawler: BrawlerModel) =>{
    let response = null

    if(Object.keys(brawler).length !== 0){
        await BrawlerRepository.insertBrawler(brawler);
        response = await HttpResponse.created();
    } else{
        response = await HttpResponse.badRequest();
    }

    return response
}

export const deleteBrawlerService = async (name:string) =>{

    let response = null;
    const isDeleted = await BrawlerRepository.deleteOneBrawler(name);


    if(isDeleted){
        response = await HttpResponse.ok({message: "deleted"});
    } else {
        response = await HttpResponse.badRequest()
    }

    return response
}

export const updateBrawlersService = async (name:string, statistics:StatisticsModel)=>{
    const data = await BrawlerRepository.FindAndModifyBrawler(name, statistics);
    let response = null

    if(Object.keys(data).length === 0){
        response = await HttpResponse.badRequest()
    } else {
        response = await HttpResponse.ok(data);
    }

    return response
}