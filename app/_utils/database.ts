import CardData from "./data_model";

class DataBase {
    private data: CardData[] = [];

    insert(card: CardData): void {
        this.data.push(card);
    }

    remove(card: CardData): void {
        let toRemove = this.data.findIndex(c => c.id === card.id);
        this.data = this.data.toSpliced(toRemove, 1);
    }

    getAll(): Array<CardData> {
        return this.data;
    }

    getCard(id?: string, name?: string): CardData | null {
        if (id !== undefined) {
            return this.data.find(c => c.id === id)!;
        } else if (name !== undefined) {
            return this.data.find(c => c.game_name === name)!;
        }
        return null;
    }
}

export const db = new DataBase();