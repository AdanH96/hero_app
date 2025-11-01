import { CustomTittleHeader } from '@/components/customs/CustomTittleHeader';
import { HeroStats } from '../hero/components/HeroStats';
import { SearchComponent } from './ui/SearchComponent';

const SearchPage = () => {
  return (
    <div>
      <CustomTittleHeader title='Búsqueda de Héroes' description='Descubre, busca y explora SuperHéroes'/>
      <HeroStats/>
      <SearchComponent/>
    </div>
  )
}
export default SearchPage;