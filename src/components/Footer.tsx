const Footer = () => {
  return (
    <footer className="bg-muted border-t border-border mt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <h3 className="font-bold text-lg mb-3">Data Sources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>World Health Organization (WHO)</li>
              <li>Environmental Protection Agency (EPA)</li>
              <li>National Oceanic and Atmospheric Administration (NOAA)</li>
              <li>Global Burden of Disease Study</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-3">About</h3>
            <p className="text-sm text-muted-foreground">
              DataObservatory transforms complex public health and environmental
              data into accessible, interactive visualizations that tell
              meaningful stories.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-3">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Methodology</li>
              <li>Download Reports</li>
              <li>API Documentation</li>
              <li>Open Source License</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} DataObservatory. Data for a healthier, cleaner world.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
