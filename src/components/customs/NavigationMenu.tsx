import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"
import { Link, useMatch } from "react-router" // 👈 te quedas en react-router

export const CustomNavigationMenu = () => {
  // activo exacto para Home
  const homeMatch = useMatch({ path: "/", end: true })
  // activo para /search y cualquier subruta /search/...
  const searchMatch = useMatch("/search/*")

  return (
    <NavigationMenu className="my-auto">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              to="/"
              className={cn(
                navigationMenuTriggerStyle(),
                "px-3 py-2 rounded-md",
                homeMatch && "bg-slate-200"
              )}
            >
              Inicio
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              to="/search"
              className={cn(
                navigationMenuTriggerStyle(),
                "px-3 py-2 rounded-md",
                searchMatch && "bg-slate-200"
              )}
            >
              Búsqueda
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
