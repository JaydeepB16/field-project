import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const airQualityData = [
  { month: "Jan", pm25: 45, pm10: 68, ozone: 32 },
  { month: "Feb", pm25: 42, pm10: 65, ozone: 35 },
  { month: "Mar", pm25: 38, pm10: 58, ozone: 40 },
  { month: "Apr", pm25: 35, pm10: 52, ozone: 45 },
  { month: "May", pm25: 32, pm10: 48, ozone: 50 },
  { month: "Jun", pm25: 30, pm10: 45, ozone: 55 },
];

const diseaseData = [
  { region: "North", cases: 234, vaccinated: 78 },
  { region: "South", cases: 189, vaccinated: 85 },
  { region: "East", cases: 312, vaccinated: 72 },
  { region: "West", cases: 267, vaccinated: 80 },
  { region: "Central", cases: 198, vaccinated: 88 },
];

const temperatureData = [
  { year: "2018", temp: 14.2 },
  { year: "2019", temp: 14.5 },
  { year: "2020", temp: 14.8 },
  { year: "2021", temp: 15.1 },
  { year: "2022", temp: 15.4 },
  { year: "2023", temp: 15.7 },
];

const publicHealthAwarenessData = [
  { name: "Daily", value: 22.2, count: 14 },
  { name: "Weekly", value: 25.4, count: 16 },
  { name: "Monthly", value: 27, count: 17 },
  { name: "Rarely", value: 25.4, count: 16 },
];

const healthInfoSourceData = [
  { name: "Social media", value: 49.2 },
  { name: "News media", value: 11.1 },
  { name: "Govt. Websites", value: 4.8 },
  { name: "Healthcare", value: 19 },
  { name: "Professionals", value: 15.9 },
];

const ewasteAwarenessData = [
  { name: "Yes", value: 82.5 },
  { name: "No", value: 17.5 },
];

const ewasteDisposalKnowledgeData = [
  { name: "Recycled properly", value: 31.7 },
  { name: "Dumped in landfills", value: 38.1 },
  { name: "Exported illegally", value: 3.2 },
  { name: "Not Sure", value: 27 },
];

const visualFormatPreferenceData = [
  { name: "Strongly agree", value: 34.9 },
  { name: "Agree", value: 47.6 },
  { name: "Neutral", value: 15.9 },
  { name: "Disagree", value: 1.6 },
];

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

const Dashboard = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Interactive Dashboard</h1>
          <p className="text-muted-foreground">
            Explore real-time visualizations of public health and environmental indicators
          </p>
        </div>

        <div className="grid gap-6">
          {/* Public Health Awareness Survey */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="text-2xl">How often you keep yourself updated about public health issues?</CardTitle>
              <CardDescription>
                63 responses from public survey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={publicHealthAwarenessData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ value }) => `${value}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {publicHealthAwarenessData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 'var(--radius)'
                    }} 
                    formatter={(value: number) => `${value}%`}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Health Information Sources Survey */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="text-2xl">Which source do you mostly rely on for health-related information?</CardTitle>
              <CardDescription>
                63 responses from public survey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={healthInfoSourceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ value }) => `${value}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {healthInfoSourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 'var(--radius)'
                    }} 
                    formatter={(value: number) => `${value}%`}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* E-waste Awareness Survey */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="text-2xl">Do you ever heard about e-waste (electronic waste) before this survey?</CardTitle>
              <CardDescription>
                63 responses from public survey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={ewasteAwarenessData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ value }) => `${value}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {ewasteAwarenessData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 'var(--radius)'
                    }} 
                    formatter={(value: number) => `${value}%`}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* E-waste Disposal Knowledge Survey */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="text-2xl">Do you know what happens to e-waste after it is discarded?</CardTitle>
              <CardDescription>
                63 responses from public survey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={ewasteDisposalKnowledgeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ value }) => `${value}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {ewasteDisposalKnowledgeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 'var(--radius)'
                    }} 
                    formatter={(value: number) => `${value}%`}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Visual Format Preference Survey */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="text-2xl">Would you like to see government health/environment data presented in simplified visual formats (like posters, infographics, apps)?</CardTitle>
              <CardDescription>
                63 responses from public survey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={visualFormatPreferenceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ value }) => `${value}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {visualFormatPreferenceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 'var(--radius)'
                    }} 
                    formatter={(value: number) => `${value}%`}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Air Quality Chart */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="text-2xl">Air Quality Trends</CardTitle>
              <CardDescription>
                Monthly particulate matter and ozone levels (μg/m³)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={airQualityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--foreground))" />
                  <YAxis stroke="hsl(var(--foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 'var(--radius)'
                    }} 
                  />
                  <Legend />
                  <Line type="monotone" dataKey="pm25" stroke="hsl(var(--chart-1))" strokeWidth={2} name="PM2.5" />
                  <Line type="monotone" dataKey="pm10" stroke="hsl(var(--chart-2))" strokeWidth={2} name="PM10" />
                  <Line type="monotone" dataKey="ozone" stroke="hsl(var(--chart-3))" strokeWidth={2} name="Ozone" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Disease Data Chart */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="text-2xl">Regional Health Indicators</CardTitle>
              <CardDescription>
                Disease cases and vaccination coverage by region
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={diseaseData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="region" stroke="hsl(var(--foreground))" />
                  <YAxis stroke="hsl(var(--foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 'var(--radius)'
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="cases" fill="hsl(var(--chart-1))" name="Cases" />
                  <Bar dataKey="vaccinated" fill="hsl(var(--chart-2))" name="Vaccination %" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Temperature Trend Chart */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="text-2xl">Global Temperature Trend</CardTitle>
              <CardDescription>
                Average annual temperature change (°C)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={temperatureData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--chart-5))" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="hsl(var(--chart-5))" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="year" 
                    stroke="hsl(var(--foreground))"
                    tick={{ fill: 'hsl(var(--foreground))' }}
                  />
                  <YAxis 
                    stroke="hsl(var(--foreground))"
                    tick={{ fill: 'hsl(var(--foreground))' }}
                    domain={[13, 16]}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 'var(--radius)'
                    }}
                    formatter={(value: number) => [`${value}°C`, 'Temperature']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="temp" 
                    stroke="hsl(var(--chart-5))" 
                    strokeWidth={3}
                    fill="url(#tempGradient)" 
                    name="Temperature °C"
                    dot={{ fill: 'hsl(var(--chart-5))', strokeWidth: 2, r: 5 }}
                    activeDot={{ r: 7, strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="shadow-soft">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Air Quality Index</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">Good</div>
                <p className="text-sm text-muted-foreground mt-1">PM2.5: 30 μg/m³</p>
              </CardContent>
            </Card>
            <Card className="shadow-soft">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Vaccination Coverage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">81%</div>
                <p className="text-sm text-muted-foreground mt-1">Regional average</p>
              </CardContent>
            </Card>
            <Card className="shadow-soft">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Temperature Change</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">+1.5°C</div>
                <p className="text-sm text-muted-foreground mt-1">Since 2018</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
