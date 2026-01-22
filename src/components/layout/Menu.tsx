import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";

import { Menu as MenuIcon } from "lucide-react";

import DecryptedText from "@/components/DecryptedText";
import { Separator } from "@/components/ui/separator";

import Logo from "@/assets/images/Logo.svg";
import { Button } from "@/components/ui/button";

export default function Menu() {
  return (
    <Drawer direction="top">
      <DrawerTrigger>
        <MenuIcon className="cursor-pointer" />
      </DrawerTrigger>
      <DrawerContent>
        <div className="flex flex-col items-center gap-8">
          <img src={Logo} alt="Logo" className="w-30.25 p-1" />
          <div className="flex flex-col items-center gap-8 text-sm">
            <a
              href="#"
              className="opacity-50 transition-opacity hover:opacity-100"
            >
              <DecryptedText text="// PRODUCT" />
            </a>
            <Separator orientation="vertical" color="#383838" />
            <a
              href="#"
              className="opacity-50 transition-opacity hover:opacity-100"
            >
              <DecryptedText text="// HIGHLIGHT" />
            </a>
            <Separator orientation="vertical" color="#383838" />
            <a
              href="#"
              className="opacity-50 transition-opacity hover:opacity-100"
            >
              <DecryptedText text="// ABOUT_US" />
            </a>
          </div>
          <div>
            <Button className="text-lg">JOIN THE WAITLIST</Button>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
