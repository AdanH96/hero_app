import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useQuery } from '@tanstack/react-query'
import { Filter, Grid, Plus, Search, SortAsc } from 'lucide-react'
import { useRef } from 'react'
import {  useSearchParams } from 'react-router'
import { getSearchFilter} from '../../hero/api/actions/getSearchFilter';
import { HeroGrid } from '../../hero/components/HeroGrid';
import { Slider } from '@/components/ui/slider'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"


export const SearchComponent = () => {

  const [params, setParams] =  useSearchParams();
  const strength = Number(params.get('strength') ?? 5);
  const strengthValue = String(strength);              
  const accordionValue = params.get('accordion') ?? '';
  const inputRef = useRef<HTMLInputElement>(null);
  // const location = useLocation();
  // const navigate = useNavigate();

  const handleFilterParams = (name:string, value: string) => {
    setParams(prev => {
      const next = new URLSearchParams(prev);
      next.set( name, value);
      return next
    })

  }
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if(event.key  === 'Enter'){
      const value = inputRef.current?.value?.trim() ?? '';
      if(value){
        
        setParams(prev => {
          const next = new URLSearchParams(prev);
          next.set('name', value);
          return next;
        })
      }else{
        setParams(prev => {
          const next = new URLSearchParams(prev);
          next.delete('name');
          return next;
        })
      }
      
    }
  }
  const name = params.get('name') ?? ''

  const {data = [], isFetching} = useQuery({
    queryKey: ['search', name, strengthValue],                
    queryFn: () => getSearchFilter({ name, strength: strengthValue }),

    retry: false,
    staleTime: 1000*50+60,
    enabled: !!name.trim(), 
  })

  return (
    <>
         {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5" />
            <Input 
            ref= {inputRef} defaultValue={params.get('name')?? ''} onKeyDown = {handleKeyDown} placeholder="Search heroes, villains, powers, teams..." className="pl-12 h-12 text-black" />
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <Button onClick = {()=>handleFilterParams('accordion', 'filters')} variant="outline" className="h-12 bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>

            <Button variant="outline" className="h-12 bg-transparent">
              <SortAsc className="h-4 w-4 mr-2" />
              Sort by Name
            </Button>

            <Button variant="outline" className="h-12 bg-transparent">
              <Grid className="h-4 w-4" />
            </Button>

            <Button className="h-12">
              <Plus className="h-4 w-4 mr-2" />
              Add Character
            </Button>
          </div>
        </div>
        {/* ADVANCED FILTERS */}
        <Accordion onValueChange = {
          (val)=> setParams(prev => {
            const next = new URLSearchParams(prev);
            const curr = next.get('accordion')
            if (curr === 'filters') next.delete('accordion') 
            if (val){
              next.set('accordion', val )
            }else{
              next.delete('accordion');
            }
            return next;
          })
        } type="single" collapsible value={accordionValue}>
          <AccordionItem value="filters">
            <AccordionTrigger>Advanced filters</AccordionTrigger>
            <AccordionContent>
              <div className="bg-white rounded-lg p-6 mb-8 shadow-sm border">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Advanced Filters</h3>
            <Button variant="ghost">Clear All</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Team</label>
              <div className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                All teams
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <div className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                All categories
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Universe</label>
              <div className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                All universes
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <div className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                All statuses
              </div>
            </div>
          </div>
          <div className="mt-4">
            {/* <label className="text-sm font-medium">Minimum Strength: 0/10</label> */}
            <div>
              <h4>Strength</h4>
              <Slider onValueChange={(val) => {
                setParams(prev => {
                  const next = new URLSearchParams(prev);
                  next.set('strength', String(val[0]));
                  return next;
              })
              }} defaultValue={[5]} max={10} step={1} />

            </div>

          </div>
        </div>
          {isFetching ? (
          <div className="text-sm text-muted-foreground">Cargando…</div>
        ) : name ? (
          data.length > 0 ? (
            <HeroGrid heroes={data} />
          ) : (
            <div className='text-sm text-muted-foreground'>No results</div>
          )
        ) : null}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
          
        </>
)}
    
  

