import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Database, TrendingUp, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import surveyImage from "@/assets/public-survey.jpg";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Where Numbers Glow Into Stories
              </h1>
              <p className="text-lg md:text-xl opacity-90">
                Explore interactive visualizations of public health and environmental data. 
                Making complex data accessible, trustworthy, and actionable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 shadow-md">
                <Link to="/about">Learn More</Link>
              </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={surveyImage} 
                alt="Community members participating in public health survey" 
                className="rounded-lg shadow-medium w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-6 rounded-lg bg-card shadow-soft">
              <div className="inline-flex p-4 rounded-full bg-primary/10">
                <Database className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Trusted Data</h3>
              <p className="text-muted-foreground">
                Sourced from WHO, EPA, NOAA, and other authoritative organizations. 
                Transparent methodology and regular updates.
              </p>
            </div>

            <div className="text-center space-y-4 p-6 rounded-lg bg-card shadow-soft">
              <div className="inline-flex p-4 rounded-full bg-primary/10">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Interactive Insights</h3>
              <p className="text-muted-foreground">
                Explore trends, patterns, and correlations through dynamic charts, 
                maps, and visual narratives.
              </p>
            </div>

            <div className="text-center space-y-4 p-6 rounded-lg bg-card shadow-soft">
              <div className="inline-flex p-4 rounded-full bg-primary/10">
                <Globe className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Global Perspective</h3>
              <p className="text-muted-foreground">
                Track health and environmental indicators across regions and time. 
                See the bigger picture with context.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Find Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">What You'll Discover</h2>
            <p className="text-muted-foreground text-lg">
              Our visualizations illuminate critical patterns in public health and the environment
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="p-6 bg-card rounded-lg shadow-soft">
              <h3 className="font-semibold text-lg mb-2 text-primary">Disease Trends</h3>
              <p className="text-muted-foreground">Track infectious disease outbreaks, chronic condition prevalence, and vaccination coverage across demographics.</p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-soft">
              <h3 className="font-semibold text-lg mb-2 text-primary">Air Quality</h3>
              <p className="text-muted-foreground">Monitor pollution levels, particulate matter, and air quality indices in real-time across urban and rural areas.</p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-soft">
              <h3 className="font-semibold text-lg mb-2 text-primary">Climate Patterns</h3>
              <p className="text-muted-foreground">Explore temperature trends, precipitation changes, and extreme weather events shaping our planet.</p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-soft">
              <h3 className="font-semibold text-lg mb-2 text-primary">Health Demographics</h3>
              <p className="text-muted-foreground">Understand health outcomes across age groups, regions, and socioeconomic factors with clear context.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Explore?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Dive into our interactive dashboards and discover the stories hidden in the data
          </p>
          <Button asChild size="lg">
            <Link to="/dashboard">
              Explore More <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
