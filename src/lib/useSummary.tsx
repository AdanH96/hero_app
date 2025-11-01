import { getSummary } from "@/heroes/pages/hero/api/actions/getSumary"
import { useQuery } from "@tanstack/react-query"


export const useSummary = () => {

    return(
        useQuery({
        queryKey:['sumData'],
        queryFn: ()=> getSummary(),
        staleTime: 1000,
  }))
}