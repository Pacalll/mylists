export interface Note {
    id: number;
    name: string;
    content: string;
    owner: number;
    users: number[];
    created_at: string;
    updated_at: string;
}
