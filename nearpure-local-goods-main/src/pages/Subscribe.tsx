import { useState } from 'react';
import { Check, Crown } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface SubscriptionPlan {
  id: string;
  name: string;
  product: string;
  price: number;
  duration: string;
  features: string[];
  popular?: boolean;
}

const Subscribe = () => {
  const { toast } = useToast();
  const [subscribedPlans, setSubscribedPlans] = useState<string[]>([]);

  const plans: SubscriptionPlan[] = [
    {
      id: 'milk-monthly',
      name: 'Daily Milk Delivery',
      product: 'Fresh Cow Milk',
      price: 1200,
      duration: 'month',
      features: [
        '500ml daily delivery',
        'Morning 6-8 AM',
        '5% cashback points',
        'Free delivery',
        'Cancel anytime'
      ]
    },
    {
      id: 'tiffin-monthly',
      name: 'Tiffin Service',
      product: 'Home-cooked Meals',
      price: 1800,
      duration: 'month',
      features: [
        'Lunch & Dinner',
        '2 meals per day',
        '10% cashback points',
        'Customizable menu',
        'Weekend delivery'
      ],
      popular: true
    },
    {
      id: 'veggie-weekly',
      name: 'Organic Vegetables',
      product: 'Fresh Vegetables',
      price: 400,
      duration: 'week',
      features: [
        '5kg mixed vegetables',
        'Twice a week delivery',
        '3% cashback points',
        'Seasonal produce',
        'Farm fresh'
      ]
    },
    {
      id: 'paneer-monthly',
      name: 'Fresh Paneer',
      product: 'Homemade Paneer',
      price: 900,
      duration: 'month',
      features: [
        '250g twice a week',
        'Made fresh daily',
        '5% cashback points',
        'No preservatives',
        'Pure cow milk'
      ]
    }
  ];

  const handleSubscribe = (plan: SubscriptionPlan) => {
    if (subscribedPlans.includes(plan.id)) {
      toast({
        title: "Already subscribed",
        description: `You are already subscribed to ${plan.name}`,
      });
      return;
    }

    setSubscribedPlans([...subscribedPlans, plan.id]);
    
    // Calculate points (5% of price)
    const points = Math.floor(plan.price * 0.05);
    
    toast({
      title: "Subscription activated!",
      description: `${plan.name} activated. You earned ${points} reward points!`,
    });
  };

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Monthly Subscription Plans
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Subscribe to fresh, pure products and earn reward points on every payment
          </p>
        </div>

        {/* Reward Points Info */}
        <Card className="mb-8 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Crown className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Earn Loyalty Points</h3>
                <p className="text-sm text-muted-foreground">
                  Get 2-10% cashback points on every subscription payment. Points expire after 90 days.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => {
            const isSubscribed = subscribedPlans.includes(plan.id);
            
            return (
              <Card
                key={plan.id}
                className={`relative overflow-hidden transition-all hover:shadow-lg ${
                  plan.popular ? 'border-primary shadow-lg' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground">Popular</Badge>
                  </div>
                )}
                
                <CardHeader>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.product}</CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-foreground">₹{plan.price}</span>
                      <span className="text-muted-foreground">/{plan.duration}</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Check size={16} className="text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                <CardFooter>
                  <Button
                    className="w-full"
                    variant={isSubscribed ? "outline" : "default"}
                    onClick={() => handleSubscribe(plan)}
                    disabled={isSubscribed}
                  >
                    {isSubscribed ? 'Subscribed' : 'Subscribe Now'}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
