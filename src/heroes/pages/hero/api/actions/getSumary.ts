import type { SummaryType } from "../../types/summaryType"
import { apiHero } from "../hero_api"


export const getSummary = async():Promise<SummaryType> => {
    const getSumary = await apiHero<SummaryType>('/summary');
    const sumData = getSumary.data;
    return sumData;
}