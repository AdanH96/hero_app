import { apiHero } from "../hero_api"

const BASE_URL = import.meta.env.VITE_API_URL

export const getHerosByPage = async(page: number, limit:number = 6, category = 'all') => {
  if (isNaN(page) || page < 1) {
    page = 1;
  }

  const params: Record<string, any> = {
    limit,
    offset: (page - 1) * limit,
  };

  // ⚠️ Solo mandar category si NO es "all"
  if (category !== 'all') {
    params.category = category;
  }

  const response = await apiHero.get("/", { params });

  const data = response.data;
  const heroe = data.heroes.map((hero: { image: any; }) => ({
    ...hero,
    image : `${BASE_URL}/images/${hero.image}`
  }));

  return {
    ...data,
    heroes: heroe
  };
};


