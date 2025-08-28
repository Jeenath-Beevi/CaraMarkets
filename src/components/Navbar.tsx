import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import caraLogo from "@/assets/images/cara_markets_logo.png";


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-nav-background border-b border-nav-background/20 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground text-sm py-2">
        <div className="container mx-auto px-4 text-center">
          Cara Markets Financial Brokers L.L.C Licensed and regulated by the SCA.
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src={caraLogo} 
              alt="Cara Markets" 
              className="h-8 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-nav-foreground hover:text-trading-gold transition-colors">
                <span>Products & Tools</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-card border-border">
                <DropdownMenuItem>Forex Trading</DropdownMenuItem>
                <DropdownMenuItem>CFD Trading</DropdownMenuItem>
                <DropdownMenuItem>Trading Platforms</DropdownMenuItem>
                <DropdownMenuItem>Market Analysis</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <a href="https://caramarkets.com/accounts/" className="text-nav-foreground hover:text-trading-gold transition-colors">
              Account
            </a>
            <a href="https://caramarkets.com/platforms/" className="text-nav-foreground hover:text-trading-gold transition-colors">
              Platform
            </a>
            <a href="https://caramarkets.com/about-us/" className="text-nav-foreground hover:text-trading-gold transition-colors">
              About Us
            </a>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" className="border-nav-foreground text-nav-foreground hover:bg-nav-foreground hover:text-nav-background">
              <a href="https://login.caramarkets.com/">LOGIN</a>
            </Button>
            <Button className="bg-trading-gold hover:bg-trading-gold/90 text-primary font-semibold">
                <a href="https://login.caramarkets.com/Account/Live">LIVE TRADING</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-nav-foreground"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-nav-background/20">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-nav-foreground hover:text-trading-gold transition-colors">
                Products & Tools
              </a>
              <a href="#" className="text-nav-foreground hover:text-trading-gold transition-colors">
                Account
              </a>
              <a href="#" className="text-nav-foreground hover:text-trading-gold transition-colors">
                Platform
              </a>
              <a href="#" className="text-nav-foreground hover:text-trading-gold transition-colors">
                About Us
              </a>
              <div className="flex flex-col space-y-2 pt-4">
                <Button variant="outline" className="border-nav-foreground text-nav-foreground hover:bg-nav-foreground hover:text-nav-background">
                  LOGIN
                </Button>
                <Button className="bg-trading-gold hover:bg-trading-gold/90 text-primary font-semibold">
                  LIVE TRADING
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;