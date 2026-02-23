import { BrawlerModel } from "../models/brawler-model";
import { StatisticsModel } from "../models/statistics-model";

const database: BrawlerModel[] = [
    {
        name: "Bea",
        trio: "Biodome",
        class: "Marksman",
        rarity: "Epic",
        statistics: {
            movementSpeed: "Normal",
            hp: 5600,
            attack: {
                damage: "1600 - 4400",
                range: "Very Long",
                reloadSpeed: "Very Fast"
            },
            super: {
                damage: "7 x 200",
                range: "Long",
                damageReduction: null,
                duration: "3s"
            }
        }
    },
    {
        name: "Colt",
        trio: "Wild West",
        class: "Damage Dealer",
        rarity: "Rare",
        statistics: {
            movementSpeed: "Normal",
            hp: 6200,
            attack: {
                damage: "6 x 720",
                range: "Long",
                reloadSpeed: "Very Fast"
            },
            super: {
                damage: "12 x 640",
                range: "Very Long",
                damageReduction: null,
                duration: null
            }
        }
    },
    {
        name: "Gene",
        trio: "Mystic Wanderers",
        class: "Controller",
        rarity: "Mythic",
        statistics: {
            movementSpeed: "Normal",
            hp: 7600,
            attack: {
                damage: "2000",
                range: "Very Long",
                reloadSpeed: "Slow"
            },
            super: {
                damage: null,
                range: "Long",
                damageReduction: null,
                duration: null
            }
        }
    },
    {
        name: "Rosa",
        trio: "Biodome",
        class: "Tank",
        rarity: "Rare",
        statistics: {
            movementSpeed: "Fast",
            hp: 10800,
            attack: {
                damage: "3 x 1000",
                range: "Short",
                reloadSpeed: "Very Fast"
            },
            super: {
                damage: null,
                range: null,
                damageReduction: "70%",
                duration: "3s"
            }
        }
    },
    {
        name: "Sandy",
        trio: "Mystic Wanderers",
        class: "Controller",
        rarity: "Legendary",
        statistics: {
            movementSpeed: "Fast",
            hp: 8200,
            attack: {
                damage: "1800",
                range: "Normal",
                reloadSpeed: "Normal"
            },
            super: {
                damage: null,
                range: "Long",
                damageReduction: null,
                duration: "9s"
            }
        }
    },
    {
        name: "Shelly",
        trio: "Wild West",
        class: "Damage Dealer",
        rarity: "Starting Brawler",
        statistics: {
            movementSpeed: "Fast",
            hp: 7800,
            attack: {
                damage: "5 x 600",
                range: "Long",
                reloadSpeed: "Normal"
            },
            super: {
                damage: "9 x 640",
                range: "Long",
                damageReduction: null,
                duration: null
            }
        }
    },
    {
        name: "Spike",
        trio: "Wild West",
        class: "Damage Dealer",
        rarity: "Legendary",
        statistics: {
            movementSpeed: "Normal",
            hp: 6000,
            attack: {
                damage: "1080/projectile",
                range: "Long",
                reloadSpeed: "Slow"
            },
            super: {
                damage: "800/s",
                range: "Long",
                damageReduction: null,
                duration: "4.5s"
            }
        }
    },
    {
        name: "Sprout",
        trio: "Biodome",
        class: "Artillery",
        rarity: "Mythic",
        statistics: {
            movementSpeed: "Normal",
            hp: 6400,
            attack: {
                damage: "2080",
                range: "Normal",
                reloadSpeed: "Normal"
            },
            super: {
                damage: null,
                range: "Long",
                damageReduction: null,
                duration: "10s"
            }
        }
    },
    {
        name: "Tara",
        trio: "Mystic Wanderers",
        class: "Damage Dealer",
        rarity: "Mythic",
        statistics: {
            movementSpeed: "Normal",
            hp: 6600,
            attack: {
                damage: "3 x 960",
                range: "Long",
                reloadSpeed: "Slow"
            },
            super: {
                damage: "1600",
                range: "Normal",
                damageReduction: null,
                duration: "1s"
            }
        }
    }
];

export const findAllBrawlers = async (): Promise<BrawlerModel[]> => {
    return database;
};

export const findBrawlerByName = async (name:string): Promise<BrawlerModel | undefined> => {
    return database.find( brawler => brawler.name === name)
}

export const insertBrawler = async (brawler: BrawlerModel) => {
    database.push(brawler)
}

export const deleteOneBrawler = async (name:string) =>{
    const index = database.findIndex((b) => b.name === name)

    if(index !== -1){
        database.splice(index, 1)
        return true
    }
    
    return false
}

export const FindAndModifyBrawler = async (name:string, statistics:StatisticsModel)=>{
    const brawlerIndex = database.findIndex((b) => b.name === name)

    if(brawlerIndex !== -1){
        database[brawlerIndex].statistics = statistics
    }

    return database[brawlerIndex];
}