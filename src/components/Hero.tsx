import { Button } from "@/components/ui/button";
import heroImage from "@/assets/images/hero-trading.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex flex-col justify-center items-center text-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-nav-background/95 via-nav-background/90 to-nav-background/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col justify-center items-center">
        <div className="max-w-3xl flex flex-col justify-center items-center">
          
          <h1 className="lg:text-4xl font-bold text-primary-foreground mb-6 leading-tight">
            Online Forex Trading With{" "}
            <span className="text-trading-gold">UAE's Elite Broker</span>
          </h1>

          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 mb-8 border border-primary-foreground/20">
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Gain access to global markets and trade over 10,000+ CFD products and derivatives. 
              Trade across asset classes like forex, indices, commodities and shares
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-4 text-lg"
            >
              <a href="https://login.caramarkets.com/Account/Demo">Open a Demo Account</a>
              
            </Button>
            <Button 
              size="lg" 
              className="bg-trading-gold hover:bg-trading-gold/90 text-primary font-semibold px-8 py-4 text-lg"
            >
                <a href="https://login.caramarkets.com/Account/Live">Open a Live Account </a>
              
            </Button>
          </div>

          {/* Trading Stats */}
          <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-primary-foreground/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-trading-gold mb-2">2000+</div>
              <div className="text-primary-foreground/80">Stocks on CFDs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-trading-gold mb-2">100+</div>
              <div className="text-primary-foreground/80">Forex Pairs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-trading-gold mb-2">50+</div>
              <div className="text-primary-foreground/80">Commodities on CFDs</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;