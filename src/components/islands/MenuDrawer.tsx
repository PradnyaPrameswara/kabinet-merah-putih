import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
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

interface MenuDrawerProps {
  items: NavItem[];
  labels: { menu: string; close: string; mainNav: string; brand: string; country: string };
}

export function MenuDrawer({ items, labels }: MenuDrawerProps) {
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
      <SheetContent closeLabel={labels.close} className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader className="p-6">
          <SheetTitle className="font-sans text-xl font-normal tracking-tight">{labels.brand}</SheetTitle>
          <SheetDescription>{labels.country}</SheetDescription>
        </SheetHeader>
        <nav aria-label={labels.mainNav} className="px-6 pb-8">
          <ul>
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
