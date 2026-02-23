export interface StatisticsModel {
    hp: number,
    movementSpeed: string,
    attack: {
        damage: string,
        range: string,
        reloadSpeed: string
    },
    super: {
        damage: string | null,
        range: string | null,
        damageReduction: string | null,
        duration: string | null
    }

};