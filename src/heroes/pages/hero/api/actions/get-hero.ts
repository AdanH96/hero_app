import type { Hero } from "../../types/heroInterface";
import { apiHero } from "../hero_api"

const baseUrl = import.meta.env.VITE_API_URL

export const getHero = async(idSlug:string) => {

    const {data} = await apiHero.get<Hero>(`/${idSlug}`);
    return {
        ...data,
        image: `${baseUrl}/images/${data.image}`
    }
}