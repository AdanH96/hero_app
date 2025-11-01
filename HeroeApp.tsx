
import { RouterProvider } from "react-router/dom";
import { router } from './src/routes/app_routes';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { HeroContext} from "@/heroes/pages/hero/context/HeroContext";


const queryClient = new QueryClient()
export const HeroeApp = () => {
  return (
    <div>

      <QueryClientProvider client={queryClient}>
        <HeroContext>
          <RouterProvider router={router} />
        
          <ReactQueryDevtools initialIsOpen={false} />
        </HeroContext>
      </QueryClientProvider>
    </div>
  )
}
