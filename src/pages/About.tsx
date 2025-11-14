import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, RefreshCw, CheckCircle, AlertCircle } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">About Our Data</h1>
            <p className="text-lg text-muted-foreground">
              Transparency is at the heart of our mission. Here's everything you need to know about 
              how we collect, process, and present data.
            </p>
          </div>

          {/* Data Sources */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" />
                Data Sources
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">World Health Organization (WHO)</h3>
                <p className="text-muted-foreground text-sm">
                  Global health statistics, disease surveillance data, vaccination coverage, 
                  and health system indicators from 194 member states.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Environmental Protection Agency (EPA)</h3>
                <p className="text-muted-foreground text-sm">
                  Air quality monitoring, water quality assessments, and environmental 
                  compliance data from thousands of monitoring stations.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">National Oceanic and Atmospheric Administration (NOAA)</h3>
                <p className="text-muted-foreground text-sm">
                  Climate observations, atmospheric measurements, and oceanographic data 
                  spanning decades of continuous monitoring.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Global Burden of Disease (GBD) Study</h3>
                <p className="text-muted-foreground text-sm">
                  Comprehensive analysis of 369 diseases and injuries across 204 countries 
                  and territories, updated annually.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Collection Methods */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                Collection Methods
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-muted-foreground">
                <strong className="text-foreground">Automated API Integration:</strong> We pull data directly from official APIs 
                using authenticated connections, ensuring data integrity and traceability.
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">Quality Assurance:</strong> All incoming data undergoes validation checks 
                for completeness, consistency, and statistical outliers.
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">Data Harmonization:</strong> Different sources use different formats. 
                We standardize units, time zones, and geographic classifications for meaningful comparisons.
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">Version Control:</strong> Every dataset version is tracked with timestamps 
                and source attribution, allowing full reproducibility.
              </p>
            </CardContent>
          </Card>

          {/* Update Frequency */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5 text-primary" />
                Update Frequency
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-border">
                  <span className="font-medium">Air Quality Data</span>
                  <span className="text-sm text-muted-foreground">Hourly</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-border">
                  <span className="font-medium">Disease Surveillance</span>
                  <span className="text-sm text-muted-foreground">Weekly</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-border">
                  <span className="font-medium">Climate Indicators</span>
                  <span className="text-sm text-muted-foreground">Monthly</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Health Demographics</span>
                  <span className="text-sm text-muted-foreground">Annually</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Limitations */}
          <Card className="shadow-medium border-l-4 border-l-destructive">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-destructive" />
                Important Limitations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-muted-foreground">
                <strong className="text-foreground">Data Gaps:</strong> Some regions have limited monitoring infrastructure, 
                leading to incomplete coverage. We clearly mark estimates and interpolations.
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">Reporting Delays:</strong> Official data may lag real-time events by days 
                or weeks depending on the indicator and source.
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">Methodological Changes:</strong> Source organizations occasionally revise 
                their methodologies, which can affect historical comparisons.
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">Correlation ≠ Causation:</strong> Our visualizations show patterns and 
                associations, but establishing causal relationships requires rigorous scientific analysis.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
