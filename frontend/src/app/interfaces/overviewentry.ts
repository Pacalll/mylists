import { ShoppingList } from "./shoppinglist";
import { Note } from "./note";

export type OverviewEntry =
  | { type: 'list'; data: ShoppingList }
  | { type: 'note'; data: Note };