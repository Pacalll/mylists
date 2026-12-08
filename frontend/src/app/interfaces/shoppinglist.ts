import { Item } from "./item";

export interface ShoppingList {
    id: number;
    name: string;
    owner: number;
    users: number[];
    items: Item[];
    created_at: string;
    updated_at: string; 
}
