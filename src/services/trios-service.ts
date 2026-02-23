import * as HttpResponse from "../utils/http-helper.ts"
import * as Repository from "../repositories/trios-repository.ts"

export const getTrioService = async ()=>{
    const data = await Repository.finAllTrios();
    const response = HttpResponse.ok(data)

    return response
}