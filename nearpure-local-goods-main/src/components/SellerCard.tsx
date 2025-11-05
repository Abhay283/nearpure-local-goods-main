import { MapPin, Star, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Seller } from '@/data/sellers';

interface SellerCardProps {
  seller: Seller;
  distance: number;
  onSubscribe?: () => void;
  onChat?: () => void;
}

const SellerCard = ({ seller, distance, onSubscribe, onChat }: SellerCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 animate-fade-in">
      <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-4xl font-bold text-primary">
            {seller.name.charAt(0)}
          </span>
        </div>
      </div>
      
      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-bold text-lg text-foreground">{seller.name}</h3>
          <p className="text-sm text-primary font-medium">{seller.product}</p>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin size={16} className="text-primary" />
            <span>{distance} km away</span>
          </div>
          <div className="flex items-center gap-1">
            <Star size={16} className="fill-yellow-400 text-yellow-400" />
            <span className="font-medium text-foreground">{seller.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-foreground">₹{seller.price}</span>
          <span className="text-xs text-muted-foreground">{seller.category}</span>
        </div>
        
        <p className="text-xs text-muted-foreground">
          Available: {seller.availability}
        </p>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button 
          onClick={onSubscribe}
          className="flex-1"
        >
          Subscribe
        </Button>
        <Button 
          onClick={onChat}
          variant="outline"
          size="icon"
        >
          <MessageCircle size={18} />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default SellerCard;
