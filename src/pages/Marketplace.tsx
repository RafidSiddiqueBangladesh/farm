import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  MapPin,
  Star,
  Verified,
  TrendingUp,
  Clock,
  ChevronDown,
  Grid3X3,
  List,
} from "lucide-react";

const crops = [
  {
    id: 1,
    name: "Organic Basmati Rice",
    farmer: "Rajesh Kumar",
    location: "Punjab, India",
    price: 52,
    unit: "per quintal",
    rating: 4.9,
    verified: true,
    image: "🌾",
    trend: "+5%",
    available: "50 tons",
    harvestDate: "Jan 15, 2026",
    category: "Grains",
  },
  {
    id: 2,
    name: "Premium Arabica Coffee",
    farmer: "Maria Santos",
    location: "Minas Gerais, Brazil",
    price: 185,
    unit: "per bag",
    rating: 4.8,
    verified: true,
    image: "☕",
    trend: "+12%",
    available: "200 bags",
    harvestDate: "Dec 20, 2025",
    category: "Beverages",
  },
  {
    id: 3,
    name: "Fresh Avocados",
    farmer: "James Otieno",
    location: "Nairobi, Kenya",
    price: 28,
    unit: "per crate",
    rating: 4.7,
    verified: true,
    image: "🥑",
    trend: "+8%",
    available: "500 crates",
    harvestDate: "Jan 10, 2026",
    category: "Fruits",
  },
  {
    id: 4,
    name: "Organic Wheat",
    farmer: "John Miller",
    location: "Kansas, USA",
    price: 42,
    unit: "per bushel",
    rating: 4.9,
    verified: true,
    image: "🌾",
    trend: "+3%",
    available: "120 tons",
    harvestDate: "Feb 1, 2026",
    category: "Grains",
  },
  {
    id: 5,
    name: "Fresh Tomatoes",
    farmer: "Ahmed Hassan",
    location: "Cairo, Egypt",
    price: 15,
    unit: "per crate",
    rating: 4.6,
    verified: true,
    image: "🍅",
    trend: "+2%",
    available: "300 crates",
    harvestDate: "Jan 5, 2026",
    category: "Vegetables",
  },
  {
    id: 6,
    name: "Organic Mangoes",
    farmer: "Priya Sharma",
    location: "Maharashtra, India",
    price: 35,
    unit: "per box",
    rating: 4.9,
    verified: true,
    image: "🥭",
    trend: "+15%",
    available: "1000 boxes",
    harvestDate: "Mar 15, 2026",
    category: "Fruits",
  },
  {
    id: 7,
    name: "Premium Soybeans",
    farmer: "Carlos Rodriguez",
    location: "Buenos Aires, Argentina",
    price: 38,
    unit: "per bushel",
    rating: 4.7,
    verified: true,
    image: "🫘",
    trend: "+4%",
    available: "200 tons",
    harvestDate: "Feb 20, 2026",
    category: "Legumes",
  },
  {
    id: 8,
    name: "Fresh Spinach",
    farmer: "Sarah Johnson",
    location: "California, USA",
    price: 12,
    unit: "per crate",
    rating: 4.8,
    verified: true,
    image: "🥬",
    trend: "+6%",
    available: "150 crates",
    harvestDate: "Jan 8, 2026",
    category: "Vegetables",
  },
];

const categories = ["All", "Grains", "Fruits", "Vegetables", "Beverages", "Legumes"];

const Marketplace = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredCrops = crops.filter((crop) => {
    const matchesSearch =
      crop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crop.farmer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crop.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || crop.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Farmer <span className="text-primary">Marketplace</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect directly with verified farmers and buyers. Fresh produce,
              fair prices, no middlemen.
            </p>
          </motion.div>

          {/* Search & Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl border border-border p-4 mb-8"
          >
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search crops, farmers, or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 bg-background"
                />
              </div>

              {/* Category Filter */}
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "secondary"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {/* View Toggle */}
              <div className="flex gap-2 border-l border-border pl-4">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredCrops.length}</span> results
            </p>
            <Button variant="ghost" size="sm" className="gap-2">
              Sort by: Relevance
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>

          {/* Crop Grid */}
          <div
            className={
              viewMode === "grid"
                ? "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                : "flex flex-col gap-4"
            }
          >
            {filteredCrops.map((crop, index) => (
              <motion.div
                key={crop.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/30 transition-all duration-300 hover:shadow-card ${
                  viewMode === "list" ? "flex flex-row" : ""
                }`}
              >
                {/* Image/Emoji Header */}
                <div
                  className={`relative bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center ${
                    viewMode === "list" ? "w-32 h-32" : "h-32"
                  }`}
                >
                  <span className="text-5xl">{crop.image}</span>
                  <Badge className="absolute top-3 right-3 bg-leaf text-primary-foreground">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {crop.trend}
                  </Badge>
                </div>

                {/* Content */}
                <div className="p-4 flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-foreground line-clamp-1">
                      {crop.name}
                    </h3>
                    <div className="flex items-center gap-1 text-accent">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-medium">{crop.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    {crop.verified && <Verified className="h-4 w-4 text-primary" />}
                    <span>{crop.farmer}</span>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                    <MapPin className="h-3 w-3" />
                    <span>{crop.location}</span>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-4">
                    <Clock className="h-3 w-3" />
                    <span>Harvest: {crop.harvestDate}</span>
                  </div>

                  <div className="flex items-end justify-between pt-3 border-t border-border">
                    <div>
                      <p className="text-2xl font-bold text-primary">${crop.price}</p>
                      <p className="text-xs text-muted-foreground">{crop.unit}</p>
                    </div>
                    <Button size="sm" variant="default">
                      Contact
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Listings
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Marketplace;
