import { getHerosByPage } from '@/heroes/pages/hero/api/actions/getHerosByPage';
import { useQuery } from '@tanstack/react-query';

export const usePagination = (actualPage:number, category:string, limit = 6) => {

  return (
    useQuery({
    queryKey: ['heroes', actualPage, category, limit],
    queryFn: () => getHerosByPage(actualPage, limit, category),
    staleTime: 1000 * 60 * 5,
})

  )
}
