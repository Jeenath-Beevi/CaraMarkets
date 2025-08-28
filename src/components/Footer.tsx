import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
//import caraLogo from "@/assets/cara-markets-logo.png";
import caraLogo from "@/assets/images/cara_markets_logo.png";
const Footer = () => {
    let today = new Date()
  return (
    <footer className="bg-nav-background text-nav-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <img 
              src={caraLogo} 
              alt="Cara Markets" 
              className="h-8 w-auto mb-4"
            />
            <p className="text-nav-foreground/80 mb-4">
              Cara Markets Financial Brokers L.L.C Office Suite 112, Building 4, Gold & Diamond Park, Sheikh Zayed Road, Dubai, UAE.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-nav-foreground/60 hover:text-trading-gold transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-nav-foreground/60 hover:text-trading-gold transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-nav-foreground/60 hover:text-trading-gold transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-nav-foreground/60 hover:text-trading-gold transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-nav-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">About Us</a></li>
              <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">Products</a></li>
              <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">Platform</a></li>
              <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">Accounts</a></li>
            </ul>
          </div>

          {/* Account Types */}
          <div>
            <h4 className="font-semibold text-nav-foreground mb-4">Legal Notices and Policies</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">Legal</a></li>
              <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">Payments Terms and Condition</a></li>
              <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">Terms of Use </a></li>
              <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">Regulation</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-nav-foreground mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">Help Center</a></li>
            </ul>
          </div>
        

            <div>
                <h4 className="font-semibold text-nav-foreground mb-4">Choose Region</h4>
                <ul className="space-y-2">
                <li><a href="#" className="text-nav-foreground/80 hover:text-trading-gold transition-colors">Change Country</a></li>
                </ul>
            </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-nav-foreground/20 pt-8 flex flex-col justify-center items-center text-center">      
            <div className="text-nav-foreground/60 text-sm mb-4 md:mb-0">
             {today.getFullYear()} &copy; All rights reserved.
            </div>
         
        </div>
      </div>
    </footer>
  );
};

export default Footer;