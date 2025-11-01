import { Badge } from '@/components/ui/badge'
import { HeroTopCards } from './HeroTopCards'
import { Heart, Trophy, User, Zap } from 'lucide-react'
import { useSummary } from '@/lib/useSummary'
import { useContext } from 'react'
import { FavouriteHeroContext } from '../context/HeroContext'

export const HeroStats = () => {
  const { favouriteCounts } = useContext(FavouriteHeroContext)
  const { data: sumData } = useSummary()

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {/* Total de personajes */}
      <HeroTopCards
        title="Total de personajes"
        icon={<User className="h-4 w-4 text-muted-foreground" />}
      >
        <div>
          <div className="text-2xl font-bold">{sumData?.totalHeroes ?? 0}</div>
          <div className="flex gap-1 mt-2">
            <Badge variant="secondary" className="text-xs">
              {sumData?.heroCount ?? 0} Heroes
            </Badge>
            <Badge variant="destructive" className="text-xs">
              {sumData?.villainCount ?? 0} Villains
            </Badge>
          </div>
        </div>
      </HeroTopCards>

      {/* Favoritos */}
      <HeroTopCards
        title="Favoritos"
        icon={<Heart className="h-4 w-4 text-muted-foreground" />}
      >
        <div className="text-lg font-bold">
          <p>{favouriteCounts}</p>
        </div>
      </HeroTopCards>

      {/* Strongest */}
      <HeroTopCards
        title="Strongest"
        icon={<Zap className="h-4 w-4 text-muted-foreground" />}
      >
        <div>
          <div className="text-lg font-bold">{sumData?.strongestHero?.name ?? '-'}</div>
          <p className="text-xs text-muted-foreground">
            Strength: {sumData?.strongestHero?.strength}/10
          </p>
        </div>
      </HeroTopCards>

      {/* Smartest */}
      <HeroTopCards
        title="Smartest"
        icon={<Trophy className="h-4 w-4 text-muted-foreground" />}
      >
        <div>
          <div className="text-lg font-bold">{sumData?.smartestHero?.name ?? '-'}</div>
          <p className="text-xs text-muted-foreground">
            Intelligence: {sumData?.smartestHero?.intelligence}/10
          </p>
        </div>
      </HeroTopCards>
    </div>
  )
}
