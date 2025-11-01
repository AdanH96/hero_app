import type { Hero } from "../../types/heroInterface";
import { apiHero } from "../hero_api"


export interface Options {
    name:string,
    team:string,
    category:string,
    universe:string,
    status:string,
    strength: string
}
const baseUrl = import.meta.env.VITE_API_URL
export const getSearchFilter = async(paramOption: Partial<Options>) => {

    const {data} = await apiHero.get<Hero[]>(`/search`, { params: paramOption });

    return data.map((h) => ({
        ...h,
        image: `${baseUrl}/images/${h.image}`
    }))
}