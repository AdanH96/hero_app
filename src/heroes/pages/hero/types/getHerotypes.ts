import type { Hero } from "./heroInterface";

export interface HerosResponse {
    total:  number;
    pages:  number;
    heroes: Hero[];
}

