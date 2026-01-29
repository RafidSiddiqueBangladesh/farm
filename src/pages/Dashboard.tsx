import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  CloudRain,
  Sun,
  Droplets,
  Thermometer,
  Wind,
  Leaf,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  MapPin,
  Calendar,
  ArrowUp,
  ArrowDown,
  BarChart3,
  Sprout,
  Bug,
  Wheat,
} from "lucide-react";
import satelliteImage from "@/assets/satellite-farm.jpg";

const weatherData = {
  current: { temp: 24, humidity: 65, wind: 12, condition: "Partly Cloudy" },
  forecast: [
    { day: "Today", high: 26, low: 18, icon: Sun, rain: "0%" },
    { day: "Tomorrow", high: 24, low: 17, icon: CloudRain, rain: "60%" },
    { day: "Wed", high: 22, low: 16, icon: CloudRain, rain: "80%" },
    { day: "Thu", high: 25, low: 18, icon: Sun, rain: "10%" },
    { day: "Fri", high: 27, low: 19, icon: Sun, rain: "5%" },
  ],
};

const cropHealth = [
  { name: "Wheat Field A", health: 92, status: "Excellent", area: "50 acres" },
  { name: "Rice Paddy B", health: 78, status: "Good", area: "30 acres" },
  { name: "Corn Field C", health: 45, status: "Attention", area: "25 acres" },
];

const alerts = [
  { type: "warning", message: "Heavy rain expected tomorrow - delay irrigation", time: "2 hours ago" },
  { type: "success", message: "Optimal harvest window for Wheat Field A in 3 days", time: "5 hours ago" },
  { type: "info", message: "Soil moisture in Rice Paddy B is at optimal levels", time: "1 day ago" },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">
              Good Morning, Farmer! 🌾
            </h1>
            <p className="text-muted-foreground">
              Here's your farm overview for today, January 9, 2026
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
            {[
              { label: "Total Land", value: "105 acres", icon: MapPin, change: null, color: "bg-primary/10 text-primary" },
              { label: "Active Crops", value: "3 types", icon: Sprout, change: null, color: "bg-leaf/10 text-leaf" },
              { label: "Expected Yield", value: "+23%", icon: TrendingUp, change: "up", color: "bg-accent/10 text-accent" },
              { label: "Market Value", value: "$45,200", icon: BarChart3, change: "up", color: "bg-primary/10 text-primary" },
            ].map((stat, index) => (
              <Card key={stat.label} className="bg-card border-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                    {stat.change && (
                      <span className="flex items-center text-xs text-leaf">
                        <ArrowUp className="h-3 w-3" />
                        12%
                      </span>
                    )}
                  </div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content - Left 2 Columns */}
            <div className="lg:col-span-2 space-y-6">
              {/* Weather Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="bg-card border-border overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-sky/10 to-primary/10 pb-4">
                    <CardTitle className="flex items-center gap-2">
                      <CloudRain className="h-5 w-5 text-sky" />
                      Weather Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Current Weather */}
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <Sun className="h-16 w-16 text-accent" />
                          <div>
                            <p className="text-4xl font-bold text-foreground">
                              {weatherData.current.temp}°C
                            </p>
                            <p className="text-muted-foreground">
                              {weatherData.current.condition}
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center">
                            <Droplets className="h-5 w-5 mx-auto text-sky mb-1" />
                            <p className="text-sm font-medium">{weatherData.current.humidity}%</p>
                            <p className="text-xs text-muted-foreground">Humidity</p>
                          </div>
                          <div className="text-center">
                            <Wind className="h-5 w-5 mx-auto text-muted-foreground mb-1" />
                            <p className="text-sm font-medium">{weatherData.current.wind} km/h</p>
                            <p className="text-xs text-muted-foreground">Wind</p>
                          </div>
                          <div className="text-center">
                            <Thermometer className="h-5 w-5 mx-auto text-destructive mb-1" />
                            <p className="text-sm font-medium">Normal</p>
                            <p className="text-xs text-muted-foreground">Heat Index</p>
                          </div>
                        </div>
                      </div>
                      {/* Forecast */}
                      <div className="flex-1 border-t md:border-t-0 md:border-l border-border pt-4 md:pt-0 md:pl-6">
                        <p className="text-sm font-medium text-foreground mb-4">5-Day Forecast</p>
                        <div className="space-y-3">
                          {weatherData.forecast.map((day) => (
                            <div key={day.day} className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground w-20">{day.day}</span>
                              <day.icon className="h-5 w-5 text-sky" />
                              <span className="text-sm text-foreground">
                                {day.high}° / {day.low}°
                              </span>
                              <Badge variant="secondary" className="text-xs">
                                <Droplets className="h-3 w-3 mr-1" />
                                {day.rain}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Satellite View */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="bg-card border-border overflow-hidden">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Leaf className="h-5 w-5 text-leaf" />
                      Satellite Crop Health Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={satelliteImage}
                        alt="Satellite view of farm"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                        <Badge className="bg-leaf text-primary-foreground">NDVI: 0.78</Badge>
                        <Badge className="bg-primary text-primary-foreground">Updated: 2h ago</Badge>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="space-y-4">
                        {cropHealth.map((crop) => (
                          <div key={crop.name}>
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <Wheat className="h-4 w-4 text-primary" />
                                <span className="font-medium text-foreground">{crop.name}</span>
                                <span className="text-xs text-muted-foreground">({crop.area})</span>
                              </div>
                              <Badge
                                variant={
                                  crop.health > 80 ? "default" : crop.health > 60 ? "secondary" : "destructive"
                                }
                              >
                                {crop.status}
                              </Badge>
                            </div>
                            <Progress value={crop.health} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Sidebar - Right Column */}
            <div className="space-y-6">
              {/* Alerts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-accent" />
                      Smart Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {alerts.map((alert, index) => (
                        <div
                          key={index}
                          className={`p-3 rounded-lg border ${
                            alert.type === "warning"
                              ? "bg-accent/10 border-accent/30"
                              : alert.type === "success"
                              ? "bg-leaf/10 border-leaf/30"
                              : "bg-sky/10 border-sky/30"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            {alert.type === "warning" ? (
                              <AlertTriangle className="h-5 w-5 text-accent mt-0.5" />
                            ) : alert.type === "success" ? (
                              <CheckCircle className="h-5 w-5 text-leaf mt-0.5" />
                            ) : (
                              <Droplets className="h-5 w-5 text-sky mt-0.5" />
                            )}
                            <div className="flex-1">
                              <p className="text-sm text-foreground">{alert.message}</p>
                              <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Droplets className="h-4 w-4" />
                        Schedule Irrigation
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Leaf className="h-4 w-4" />
                        Request Soil Test
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Bug className="h-4 w-4" />
                        Report Pest Issue
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Calendar className="h-4 w-4" />
                        Plan Harvest
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Market Prices */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Market Prices
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { crop: "Wheat", price: "$42/bushel", change: 3.2, up: true },
                        { crop: "Rice", price: "$52/quintal", change: 1.5, up: true },
                        { crop: "Corn", price: "$28/bushel", change: 0.8, up: false },
                      ].map((item) => (
                        <div key={item.crop} className="flex items-center justify-between">
                          <span className="font-medium text-foreground">{item.crop}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">{item.price}</span>
                            <span
                              className={`flex items-center text-xs ${
                                item.up ? "text-leaf" : "text-destructive"
                              }`}
                            >
                              {item.up ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                              {item.change}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
