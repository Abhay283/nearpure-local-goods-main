import { useState, useEffect } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import SellerCard from '@/components/SellerCard';
import { mockSellers, Seller } from '@/data/sellers';
import { getCurrentLocation, getDistance, Coordinates } from '@/utils/geolocation';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';

interface SellerWithDistance extends Seller {
  distance: number;
}

const Home = () => {
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sellers, setSellers] = useState<SellerWithDistance[]>([]);
  const [radiusFilter, setRadiusFilter] = useState(5);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { toast } = useToast();

  const categories = [
    { name: 'Dairy', icon: '🥛', color: 'from-blue-500/20 to-blue-600/10' },
    { name: 'Vegetables', icon: '🥬', color: 'from-green-500/20 to-green-600/10' },
    { name: 'Fruits', icon: '🍎', color: 'from-red-500/20 to-red-600/10' },
    { name: 'Meals', icon: '🍱', color: 'from-orange-500/20 to-orange-600/10' },
  ];

  const requestLocation = async () => {
    setLoading(true);
    try {
      const location = await getCurrentLocation();
      setUserLocation(location);
      calculateDistances(location);
      toast({
        title: "Location detected",
        description: "Showing sellers near you",
      });
    } catch (error) {
      console.error('Location error:', error);
      toast({
        title: "Location access denied",
        description: "Using default location. Please enable location access for accurate results.",
        variant: "destructive",
      });
      // Use default location (Lucknow, India)
      const defaultLocation = { lat: 26.8467, lng: 80.9462 };
      setUserLocation(defaultLocation);
      calculateDistances(defaultLocation);
    } finally {
      setLoading(false);
    }
  };

  const calculateDistances = (location: Coordinates) => {
    const sellersWithDistance = mockSellers.map(seller => ({
      ...seller,
      distance: getDistance(location.lat, location.lng, seller.lat, seller.lng)
    })).sort((a, b) => b.rating - a.rating); // Sort by rating (highest first)
    
    setSellers(sellersWithDistance);
  };

  const handleCategoryClick = async (category: string) => {
    setSelectedCategory(category);
    await requestLocation();
  };

  const filteredSellers = sellers.filter(seller => {
    const matchesSearch = seller.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         seller.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? seller.category === selectedCategory : true;
    const withinRadius = seller.distance <= radiusFilter;
    return matchesSearch && matchesCategory && withinRadius;
  });

  const handleSubscribe = (seller: Seller) => {
    toast({
      title: "Subscription initiated",
      description: `Starting subscription for ${seller.product} from ${seller.name}`,
    });
  };

  const handleChat = (seller: Seller) => {
    toast({
      title: "Chat opened",
      description: `Starting conversation with ${seller.name}`,
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Detecting your location...</p>
        </div>
      </div>
    );
  }

  if (!selectedCategory) {
    return (
      <div className="min-h-screen pb-20 md:pb-8">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-primary/5 py-12 px-4">
          <div className="container mx-auto max-w-4xl text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Discover Pure Goods <span className="text-primary">Near You</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect with local sellers offering unpackaged, fresh, and pure products within your neighborhood
            </p>
          </div>
        </section>

        {/* Categories Section */}
        <section className="container mx-auto px-4 py-12 max-w-6xl">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
            What are you looking for?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => handleCategoryClick(category.name)}
                className="group relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br border border-border hover:border-primary transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-50 group-hover:opacity-70 transition-opacity`} />
                <div className="relative space-y-4 text-center">
                  <div className="text-6xl">{category.icon}</div>
                  <h3 className="text-xl font-bold text-foreground">{category.name}</h3>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-primary/5 py-8 px-4">
        <div className="container mx-auto max-w-4xl text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedCategory(null)}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back to categories
            </Button>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            {selectedCategory} Sellers <span className="text-primary">Near You</span>
          </h1>
          
          {userLocation && (
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <MapPin size={16} className="text-primary" />
              <span>Sorted by rating</span>
            </div>
          )}
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              type="text"
              placeholder="Search for milk, vegetables, tiffin..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <span className="text-sm text-muted-foreground self-center">Radius:</span>
            {[2, 5, 10].map((radius) => (
              <Button
                key={radius}
                variant={radiusFilter === radius ? "default" : "outline"}
                size="sm"
                onClick={() => setRadiusFilter(radius)}
              >
                {radius} km
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Sellers Grid */}
      <section className="container mx-auto px-4 pb-8 max-w-6xl">
        {filteredSellers.length === 0 ? (
          <div className="text-center py-16 space-y-4">
            <div className="w-24 h-24 bg-muted rounded-full mx-auto flex items-center justify-center">
              <MapPin size={48} className="text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">No sellers found nearby</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Try increasing the radius or searching for different products
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-sm text-muted-foreground">
                Found {filteredSellers.length} seller{filteredSellers.length !== 1 ? 's' : ''} within {radiusFilter} km
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSellers.map((seller) => (
                <SellerCard
                  key={seller.id}
                  seller={seller}
                  distance={seller.distance}
                  onSubscribe={() => handleSubscribe(seller)}
                  onChat={() => handleChat(seller)}
                />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default Home;
