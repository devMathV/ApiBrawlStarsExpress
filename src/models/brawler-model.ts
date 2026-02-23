export interface BrawlerModel {
    name: string,
    trio: string,
    class: string,
    rarity: string,
    statistics: {
        movementSpeed: string,
        hp: number,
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
    }
};