import React from "react";
import { Link } from "react-router-dom";
import { LazyImage } from "@/components/LazyImage";
import { Linkedin, Twitter, Facebook, Instagram, Youtube, Menu, X } from "lucide-react";
import { onSiteUrl } from "@/lib/contractor-services";
import { SiTiktok } from "react-icons/si";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import {
  DigitalMarketingDropdown,
  LocalSEODropdown,
  ResourcesDropdown,
  CompanyDropdown,
} from "./NavigationDropdowns";

const MainNavigation = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  return (
    <nav className="border-b border-border/50 bg-background/60 backdrop-blur-sm sticky top-0 z-50" onKeyDown={(event) => {
      if (event.key === "Escape") setMenuOpen(false);
    }}>
      <div className="w-full max-w-[1600px] mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo — fixed size, no shrink */}
          <Link to="/" className="flex-shrink-0 hover:opacity-80 transition-opacity">
            <LazyImage
              src="/lovable-uploads/7223877a-0a55-4ae4-9fbe-ad1c46acae0f.png"
              alt="Digital Frontier Company - Memphis Digital Marketing Agency Logo"
              displayWidth={300}
              displayHeight={300}
              optimization={{ priority: true }}
              className="h-20 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-4 lg:hidden">
            <a href={onSiteUrl} className="whitespace-nowrap font-semibold text-cyan-300">On-Site AI</a>
            <button type="button" aria-expanded={menuOpen} aria-controls="site-menu" aria-label="Menu" className="p-2 text-white" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Nav links */}
          <div id="site-menu" onClick={(event) => {
            if (event.target instanceof Element && event.target.closest('a')) setMenuOpen(false);
          }} className={`${menuOpen ? "flex" : "hidden"} max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:flex-col max-lg:bg-slate-950 max-lg:p-4 lg:flex items-center gap-2 lg:gap-4`}>
            <NavigationMenu className="max-lg:w-full max-lg:max-w-none max-lg:[&>div]:w-full [&_.origin-top-center]:max-h-[65dvh] [&_.origin-top-center]:overflow-y-auto max-md:[&_.origin-top-center_ul]:max-w-full">
              <NavigationMenuList className="gap-0 max-lg:flex-wrap">
                <NavigationMenuItem className="hidden lg:block">
                  <NavigationMenuLink href={onSiteUrl} className="inline-flex h-10 items-center whitespace-nowrap px-3 text-sm font-semibold text-cyan-300 hover:underline">
                    On-Site AI
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-xs lg:text-sm px-2 lg:px-3">Digital Marketing</NavigationMenuTrigger>
                  <DigitalMarketingDropdown />
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-xs lg:text-sm px-2 lg:px-3">Local SEO</NavigationMenuTrigger>
                  <LocalSEODropdown />
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-xs lg:text-sm px-2 lg:px-3">Resources</NavigationMenuTrigger>
                  <ResourcesDropdown />
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-xs lg:text-sm px-2 lg:px-3">Company</NavigationMenuTrigger>
                  <CompanyDropdown />
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      to="/newsletter"
                      className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-2 lg:px-3 py-2 text-xs lg:text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                    >
                      Newsletter
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Social icons */}
            <div className="hidden xl:flex items-center gap-2 ml-2">
              <a href="https://www.linkedin.com/company/digital-frontier-company" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://x.com/DigitalFro14616" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61572896248731" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://www.instagram.com/digital_frontier_company/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://www.youtube.com/@Digital_FrontierCO" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
              <a href="https://www.tiktok.com/@digitalfrontierco" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <SiTiktok className="h-4 w-4" />
              </a>
            </div>

            {/* CTA buttons */}
            <div className="flex items-center gap-2 xl:ml-2">
              <Link
                to="/modern-contact-form"
                className="whitespace-nowrap px-4 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors text-xs lg:text-sm"
              >
                Book a Call →
              </Link>
              <Link
                to="/newsletter"
                className="whitespace-nowrap px-4 lg:max-xl:hidden py-2 border border-primary/30 text-primary rounded-lg font-medium hover:bg-primary/10 transition-colors text-xs lg:text-sm"
              >
                Subscribe
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default MainNavigation;
