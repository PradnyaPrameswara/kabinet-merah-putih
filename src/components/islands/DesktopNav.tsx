import { cn } from "cn";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import type { NavItem } from "@/types";

interface DesktopNavProps {
  items: NavItem[];
  label: string;
  currentPath: string;
}

const linkClass =
  "caps flex h-11 text-xs items-center px-4 whitespace-nowrap underline-offset-6 hover:bg-transparent hover:text-current hover:underline focus:bg-transparent focus:text-current xl:px-6";

export function DesktopNav({ items, label, currentPath }: DesktopNavProps) {
  return (
    <NavigationMenu aria-label={label}>
      <NavigationMenuList className="gap-0">
        {items.map((item) => (
          <NavigationMenuItem key={item.href}>
            {item.children ? (
              <>
                <NavigationMenuTrigger className={cn(
                    linkClass,
                    item.href === currentPath && "underline",
                    "bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-current data-[state=open]:hover:bg-transparent data-[state=open]:focus:bg-transparent",
                  )}>
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="z-50 origin-top-left">
                  <ul className="w-64">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <NavigationMenuLink href={child.href} className="p-3">
                          <span className="text-base tracking-tight">{child.label}</span>
                          <span className="text-muted-foreground">{child.description}</span>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink
                href={item.href}
                aria-current={item.href === currentPath ? "page" : undefined}
                className={cn(linkClass, "flex-row rounded-none py-0 aria-[current=page]:underline")}
              >
                {item.label}
              </NavigationMenuLink>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
