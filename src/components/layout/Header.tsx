import { Button } from "@/components/brumes/button";
import DecryptedText from "@/components/DecryptedText";
import Menu from "@/components/layout/Menu";
import { Separator } from "@/components/ui/separator";

import Logo from "@/assets/images/Logo.svg";

export default function Header() {
  return (
    <nav className="fixed top-0 right-0 left-0 z-50 border-b-[0.5px] border-b-white/8 backdrop-blur-xl">
      <div className="mx-auto flex max-w-360 items-center justify-between px-20 py-3 not-lg:px-4">
        <img src={Logo} alt="Logo" className="w-30.25 p-1" />
        <div className="flex flex-row items-center gap-8 text-sm not-lg:hidden">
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
        <div className="not-lg:hidden">
          <Button className="text-lg">JOIN THE WAITLIST</Button>
        </div>
        <div className="lg:hidden">
          <Menu />
        </div>
      </div>
    </nav>
  );
}
