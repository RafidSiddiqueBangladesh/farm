import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Star, Verified, TrendingUp, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const featuredCrops = [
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
  },
];

export const MarketplacePreview = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4"
            >
              Digital Marketplace
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl font-bold text-foreground"
            >
              Farm Fresh, Direct to You
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/marketplace">
              <Button variant="outline" className="group">
                View All Listings
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Crop Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCrops.map((crop, index) => (
            <motion.div
              key={crop.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/30 transition-all duration-300 hover:shadow-card"
            >
              {/* Image/Emoji Header */}
              <div className="relative h-32 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <span className="text-6xl">{crop.image}</span>
                <Badge className="absolute top-3 right-3 bg-leaf text-primary-foreground">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {crop.trend}
                </Badge>
              </div>

              {/* Content */}
              <div className="p-4">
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
                  {crop.verified && (
                    <Verified className="h-4 w-4 text-primary" />
                  )}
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
                    <p className="text-2xl font-bold text-primary">
                      ${crop.price}
                    </p>
                    <p className="text-xs text-muted-foreground">{crop.unit}</p>
                  </div>
                  <Button size="sm" variant="default">
                    View Details
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 bg-card rounded-2xl p-6 border border-border"
        >
          {[
            { label: "Active Listings", value: "45,000+" },
            { label: "Verified Farmers", value: "12,000+" },
            { label: "Transactions Today", value: "2,340" },
            { label: "Average Savings", value: "23%" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-primary mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
