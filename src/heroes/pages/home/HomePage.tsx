import {useContext, useEffect, useMemo, useState } from "react"
import { Zap, Shield, Heart} from "lucide-react"
import { CustomTittleHeader } from "../../../components/customs/CustomTittleHeader"
import { HeroStats } from "../hero/components/HeroStats"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HeroGrid } from "../hero/components/HeroGrid"
import { CustomPagination } from "@/components/customs/CustomPagination"
import { getHerosByPage } from "../hero/api/actions/getHerosByPage"
import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router"
import { useSummary } from "@/lib/useSummary"
import { usePagination } from "@/lib/usePagination"
import { FavouriteHeroContext } from "../hero/context/HeroContext"

interface Hero {
  id: string
  name: string
  alias: string
  powers: string[]
  description: string
  strength: number
  team: string
  image: string
}

const initialHeroes: Hero[] = [
  {
    id: "1",
    name: "Clark Kent",
    alias: "Superman",
    powers: ["Super Strength", "Flight", "Heat Vision", "X-Ray Vision"],
    description: "The Last Son of Krypton, protector of Earth and symbol of hope.",
    strength: 10,
    team: "Justice League",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "2",
    name: "Bruce Wayne",
    alias: "Batman",
    powers: ["Martial Arts", "Detective Skills", "Advanced Technology"],
    description: "The Dark Knight of Gotham City, using fear as a weapon against crime.",
    strength: 8,
    team: "Justice League",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "3",
    name: "Diana Prince",
    alias: "Wonder Woman",
    powers: ["Super Strength", "Flight", "Lasso of Truth", "Combat Skills"],
    description: "Amazonian princess and warrior, champion of truth and justice.",
    strength: 9,
    team: "Justice League",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "4",
    name: "Barry Allen",
    alias: "The Flash",
    powers: ["Super Speed", "Time Travel", "Speed Force"],
    description: "The Fastest Man Alive, protector of Central City.",
    strength: 7,
    team: "Justice League",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "5",
    name: "Peter Parker",
    alias: "Spider-Man",
    powers: ["Wall Crawling", "Spider Sense", "Web Shooting", "Super Agility"],
    description: "Your friendly neighborhood Spider-Man, with great power comes great responsibility.",
    strength: 7,
    team: "Avengers",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "6",
    name: "Tony Stark",
    alias: "Iron Man",
    powers: ["Powered Armor", "Genius Intellect", "Advanced Technology"],
    description: "Billionaire genius inventor who uses his technology to protect the world.",
    strength: 8,
    team: "Avengers",
    image: "/placeholder.svg?height=200&width=200",
  },
]
type tabType = 'all'|'favorites'|'villains'|'heroes';

export const HomePage = () => {
  const [heroes, setHeroes] = useState<Hero[]>(initialHeroes)
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const {data:sumData} = useSummary();
  const [tabsParams, setTabsParams] = useSearchParams();
  const {favouriteCounts, favourites} = useContext(FavouriteHeroContext);


  const activeTab = tabsParams.get('tab') || 'all';
  const activePage = tabsParams.get('page') || '1';
  const categoryParam = tabsParams.get('category') || 'all';

 const handleActiveTab = (newTab: tabType, category?: string) => {
    setTabsParams(prev => {
    const next = new URLSearchParams(prev);   next.set('tab', newTab);
    next.set('page', '1');
    if (category) next.set('category', category);     // heroes/villains
      else next.delete('category');                     // all/favorites => sin filtro
      return next;
  });
 }

  const handlePage = (newPage : number) => {
    setTabsParams (prev => {
      if(newPage<1){
        return prev;
      }
      prev.set('page', String(newPage));
      return prev;
    });
  }


  const actualPage = Number(activePage) || 1;
  const {data} = usePagination(actualPage,categoryParam);
  
  const handleCategory = (newCategory: string) => {
  setTabsParams(prev => {
    const next = new URLSearchParams(prev);
    next.set('category', newCategory);
    next.set('page', '1'); // opcional pero MUY recomendado al cambiar categoría
    return next;
  });
};

  useEffect(() => {
  const validTabs: tabType[] = ['all', 'favorites', 'villains', 'heroes'];

  if (!validTabs.includes(activeTab as tabType)) {
    setTabsParams(prev => {
      prev.set("tab", "all");
      return prev;
    });
  }

  if (data?.pages && Number(activePage) > data.pages || Number(activePage) < 0) {
    setTabsParams(prev => {
      prev.set("page", "1");  // ← simplemente reescribes la URL
      return prev;
    });
  }
}, [activeTab, activePage, data?.pages]);


  const [newHero, setNewHero] = useState<Omit<Hero, "id">>({
    name: "",
    alias: "",
    powers: [],
    description: "",
    strength: 5,
    team: "",
    image: "/placeholder.svg?height=200&width=200",
  })

  const filteredHeroes = heroes.filter(
    (hero) =>
      hero.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hero.alias.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hero.powers.some((power) => power.toLowerCase().includes(searchTerm.toLowerCase())) ||
      hero.team.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddHero = () => {
    if (newHero.name && newHero.alias) {
      const hero: Hero = {
        ...newHero,
        id: Date.now().toString(),
        powers: newHero.powers.length > 0 ? newHero.powers : ["Unknown Power"],
      }
      setHeroes([...heroes, hero])
      setNewHero({
        name: "",
        alias: "",
        powers: [],
        description: "",
        strength: 5,
        team: "",
        image: "/placeholder.svg?height=200&width=200",
      })
      setIsDialogOpen(false)
    }
  }

  const handlePowerInput = (powerString: string) => {
    const powers = powerString
      .split(",")
      .map((power) => power.trim())
      .filter((power) => power.length > 0)
    setNewHero({ ...newHero, powers })
  }

  const getStrengthColor = (strength: number) => {
    if (strength >= 9) return "text-red-500"
    if (strength >= 7) return "text-orange-500"
    if (strength >= 5) return "text-yellow-500"
    return "text-green-500"
  }

  const getStrengthIcon = (strength: number) => {
    if (strength >= 9) return <Zap className="h-4 w-4" />
    if (strength >= 7) return <Shield className="h-4 w-4" />
    return <Heart className="h-4 w-4" />
  }
  
  return (
    <>
      {/* Header */}
      <CustomTittleHeader
        title="Universo de Héroes"
        description="Descubre, busca y explora SuperHéroes"
      />

      {/* Stats */}
      <HeroStats />

      {/* RESTO DE COMPONENTES */}

      {/* Tabs */}
        <Tabs value={activeTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger onClick = {()=>handleActiveTab('all')}value="all">All Characters ({data?.total})</TabsTrigger > 
            <TabsTrigger onClick = {()=>handleActiveTab('favorites')}value="favorites" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Favorites {favouriteCounts}
            </TabsTrigger>
            <TabsTrigger onClick = {()=>handleActiveTab('heroes', 'hero')} value="heroes">Heroes ({sumData?.heroCount})</TabsTrigger>
            <TabsTrigger onClick = {()=>handleActiveTab('villains', 'villain')}value="villains">Villains ({sumData?.villainCount})</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
           <HeroGrid heroes={data?.heroes ?? []}/>
          </TabsContent>
          <TabsContent value="favorites">
            <HeroGrid heroes={favourites}/> 
          </TabsContent>
          <TabsContent value="heroes">
            <HeroGrid heroes={data?.heroes ?? []}/>
            <h1>Heros</h1>
          </TabsContent>
          <TabsContent value="villains">
           <HeroGrid heroes={data?.heroes ?? []}/>
            <h1>Villains</h1>
          </TabsContent>
        </Tabs>


        {/* Pagination */}
      <CustomPagination onPageChanged={handlePage}currentPage={Number(activePage)} totalPages={data?.pages ?? 1}/>
        </>
 
  )
}
