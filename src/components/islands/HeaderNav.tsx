import { cn } from "cn";
import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { NavItem } from "@/types";

interface HeaderNavProps {
  items: NavItem[];
  labels: { menu: string; close: string; mainNav: string; brand: string; country: string };
}

const linkClass =
  "caps flex h-11 text-xs items-center px-4 whitespace-nowrap underline-offset-6 hover:bg-transparent hover:text-current hover:underline focus:bg-transparent focus:text-current xl:px-6";

interface DesktopNavProps extends HeaderNavProps {
  currentPath: string;
}

export function DesktopNav({ items, labels, currentPath }: DesktopNavProps) {
  return (
    <NavigationMenu viewport={false} aria-label={labels.mainNav}>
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

export function MenuDrawer({ items, labels }: HeaderNavProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          aria-label={labels.menu}
          className="caps h-11 gap-3 text-xs px-2 hover:bg-transparent hover:text-current has-[>svg]:px-2"
        >
          <MenuIcon className="size-5" />
          <span className="hidden sm:inline">{labels.menu}</span>
        </Button>
      </SheetTrigger>
      <SheetContent closeLabel={labels.close} side="left" className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader className="border-b p-6">
          <SheetTitle className="font-sans text-xl font-normal tracking-tight">{labels.brand}</SheetTitle>
          <SheetDescription>{labels.country}</SheetDescription>
        </SheetHeader>
        <nav aria-label={labels.mainNav} className="px-6 pb-8">
          <ul className="divide-y">
            {items.map((item) => (
              <li key={item.href} className="py-1">
                <SheetClose asChild>
                  <a href={item.href} className="block py-3 text-2xl tracking-tight">
                    {item.label}
                  </a>
                </SheetClose>
                {item.children && (
                  <ul className="pb-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <SheetClose asChild>
                          <a href={child.href} className="block py-2.5 text-muted-foreground">
                            {child.label}
                          </a>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
