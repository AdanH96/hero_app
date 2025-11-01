import axios from 'axios';


const baseUrl = import.meta.env.VITE_API_URL

export const apiHero = axios.create({
    baseURL: `${baseUrl}/api/heroes`
});