import { motion } from "framer-motion";
import {
  CloudRain,
  Droplets,
  Leaf,
  Satellite,
  LineChart,
  ShoppingCart,
  Truck,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: CloudRain,
    title: "Smart Weather Advisory",
    description:
      "Real-time weather updates with crop-specific alerts for rain, frost, heat waves, and flooding.",
    color: "bg-sky/10 text-sky",
  },
  {
    icon: Droplets,
    title: "AI Irrigation Control",
    description:
      "Automated irrigation decisions based on soil moisture, weather forecasts, and crop needs.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Leaf,
    title: "Soil Intelligence",
    description:
      "Smart fertilizer recommendations based on real-time soil data to prevent overuse and damage.",
    color: "bg-leaf/10 text-leaf",
  },
  {
    icon: Satellite,
    title: "Satellite Crop Monitoring",
    description:
      "AI-powered analysis of satellite imagery to detect crop stress, pests, and diseases early.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: LineChart,
    title: "Yield Forecasting",
    description:
      "Predict harvest quantities and quality using historical data and current conditions.",
    color: "bg-earth/10 text-earth",
  },
  {
    icon: ShoppingCart,
    title: "Digital Marketplace",
    description:
      "Connect directly with buyers, wholesalers, and retailers. No middlemen, better prices.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Truck,
    title: "Supply Chain Tracking",
    description:
      "Track your produce from harvest to buyer with cold storage and transport partner integration.",
    color: "bg-leaf-dark/10 text-leaf-dark",
  },
  {
    icon: Shield,
    title: "Verified Transactions",
    description:
      "Secure, verified farmer and buyer accounts with protected transactions and messaging.",
    color: "bg-accent/10 text-accent",
  },
];

export const Features = () => {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4"
          >
            Powerful Features
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            Everything You Need for{" "}
            <span className="text-primary">Smart Farming</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            From AI-powered advisories to direct market access, our platform provides
            all the tools modern farmers need to thrive.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-card"
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${feature.color} mb-4 transition-transform group-hover:scale-110`}
              >
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
