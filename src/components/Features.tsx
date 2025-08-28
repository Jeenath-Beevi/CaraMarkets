import { Shield, TrendingUp, HeadphonesIcon, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Features = () => {
  const features = [
    {
      icon: TrendingUp,
      title: "30+ years experience",
      description: "Experienced trading professionals supports our clients in achieving their financial goals."
    },
    {
      icon: Shield,
      title: "Trusted and Regulated",
      description: "Licensed and regulated by the (SCA) to protect your investments."
    },
    {
      icon: DollarSign,
      title: "Low costs and competitive rates",
      description: "Trade affordably with some of the best rates in the region."
    },
    {
      icon: HeadphonesIcon,
      title: "Enhanced Customer Support",
      description: "Get expert help when you need it—fast, friendly, and professional."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Why Cara Markets?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The Trusted Broker Behind Every Successful Trade
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow border-border">
                <CardContent className="pt-8">
                  <div className="w-16 h-16 bg-trading-blue rounded-full flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;