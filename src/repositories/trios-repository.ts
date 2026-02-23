import { TrioModel } from "../models/trio-model"
import fs from "fs/promises"

const database = [
    {
        id: 1,
        name: "Wild West"
    }
]

export const finAllTrios = async (): Promise<TrioModel[]> =>{
    const data = await fs.readFile("./src/data/trios.json", "utf-8")
    const trios: TrioModel[] = JSON.parse(data)
    return trios;
}