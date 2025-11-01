import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import type { Hero } from "../types/heroInterface";


interface FavouriteHeroContext{

    favourites: Hero[],
    favouriteCounts: number,

    isFavorite: (hero: Hero)=> boolean,
    toggleFavourite: (hero : Hero) => void,

}


export const FavouriteHeroContext = createContext({} as FavouriteHeroContext);

const loadFromLocalStorage = ():Hero[]=> {

    const favorites = localStorage.getItem('favorites');
    if(favorites){
        return JSON.parse(favorites);
    }else{
        return [];
    }
}

export const HeroContext = ({children}: PropsWithChildren) => {

    const [favorites, setFavourites] = useState<Hero[]>(loadFromLocalStorage());

    useEffect(()=>{
    localStorage.setItem('favorites', JSON.stringify(favorites));
    },[favorites])

    const favoriteCounts = favorites.length;

    const toggleFavourite = (hero: Hero) => {
        
        const favs = favorites.find(h => h.id === hero.id);
        if(favs){
            setFavourites(favorites.filter(h => h.id !== hero.id));
            return;
        }

        setFavourites([...favorites, hero])
    }

    const isFavorite = (hero: Hero) => {
        return favorites.some(h => h.id === hero.id);   
    }
  return (
   <FavouriteHeroContext.Provider value={{
    favourites : favorites,
    favouriteCounts: favoriteCounts,

    isFavorite: isFavorite,
    toggleFavourite: toggleFavourite
   }}>
    {children}
    </FavouriteHeroContext.Provider>
  )
}
