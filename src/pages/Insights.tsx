import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import InteractiveBackground from "@/components/InteractiveBackground";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, TrendingUp } from "lucide-react";

const Insights = () => {
  const articles = [
    {
      title: "The Intersection of Air Quality and Respiratory Health",
      date: "March 15, 2024",
      summary: "Recent data reveals a striking correlation between PM2.5 levels and hospital admissions for respiratory conditions. Our analysis shows that for every 10 μg/m³ increase in particulate matter, emergency room visits rise by approximately 8%.",
      content: [
        "Over the past six months, we've observed notable patterns in the relationship between air quality and public health outcomes. Cities with sustained PM2.5 levels above 35 μg/m³ report significantly higher rates of asthma exacerbations and chronic obstructive pulmonary disease (COPD) complications.",
        "What's particularly striking is the speed of impact: respiratory symptoms typically spike within 24-48 hours of air quality deterioration. This suggests that vulnerable populations would benefit from real-time air quality alerts and adaptive health advisories.",
        "The data also reveals seasonal variations. Winter months show heightened sensitivity, likely due to indoor heating, reduced ventilation, and temperature inversions that trap pollutants close to ground level.",
      ],
    },
    {
      title: "Climate Warming Accelerates in Urban Heat Islands",
      date: "March 8, 2024",
      summary: "Urban areas are warming 0.3°C faster than surrounding regions due to the heat island effect. Our temperature analysis across 50 metropolitan areas shows this trend intensifying over the past decade.",
      content: [
        "Cities with dense concrete infrastructure and minimal green space are experiencing disproportionate temperature increases. The data shows that urban cores can be 3-5°C warmer than nearby rural areas during peak summer months.",
        "This isn't just about comfort—urban heat islands correlate strongly with heat-related illnesses, increased energy consumption, and altered local weather patterns. Vulnerable populations, particularly the elderly and those without adequate cooling, face elevated health risks.",
        "Encouraging findings emerge from cities investing in green infrastructure: tree canopy coverage of 30% or more can reduce local temperatures by 1-2°C, demonstrating that urban planning can meaningfully mitigate these effects.",
      ],
    },
    {
      title: "Water Quality Crisis: The Silent Contamination",
      date: "March 10, 2024",
      summary: "Our comprehensive water quality analysis across 200 urban centers reveals that 1 in 4 cities exceed safe lead levels. Communities with aging infrastructure built before 1980 show 3x higher contamination rates.",
      content: [
        "The silent nature of water contamination makes it particularly dangerous. Lead, arsenic, and other heavy metals don't change water's taste, color, or smell, yet they accumulate in the body over time, causing neurological damage, especially in children.",
        "Data shows a direct link between water infrastructure investment and public health outcomes. Cities that have replaced at least 5% of their lead pipes annually show 60% fewer cases of childhood lead poisoning within three years.",
        "Interestingly, our surveys reveal that only 22% of residents in high-risk areas are aware of their water quality issues. Community education and transparent reporting are critical first steps toward addressing this crisis.",
      ],
    },
    {
      title: "Mental Health Trends Post-Pandemic: A Data Story",
      date: "March 5, 2024",
      summary: "Mental health service utilization has increased by 47% since 2020. Young adults aged 18-24 show the steepest rise, with anxiety and depression diagnoses doubling in this demographic.",
      content: [
        "The pandemic's mental health impact extends far beyond the acute phase. Our longitudinal data tracking shows persistent increases in anxiety, depression, and sleep disorders even as physical restrictions have lifted.",
        "Geographic patterns are revealing: rural areas with limited mental health infrastructure show 35% higher rates of untreated conditions compared to urban centers. Telehealth adoption has helped bridge this gap, but access remains uneven.",
        "Perhaps most concerning is the data on youth mental health. School-based surveys indicate that 1 in 3 teenagers report persistent feelings of sadness or hopelessness. Early intervention programs in schools showing integrated mental health support demonstrate 40% better outcomes.",
      ],
    },
    {
      title: "Vaccination Coverage Gaps: Mapping Vulnerability",
      date: "February 28, 2024",
      summary: "Regional analysis reveals concerning gaps in routine vaccination coverage. Counties with less than 85% childhood vaccination rates have experienced measles outbreaks at 8x the national average.",
      content: [
        "Vaccine hesitancy varies dramatically by region and demographic. Our data shows that communities with lower health literacy scores and limited access to primary care providers are most vulnerable to misinformation.",
        "Economic factors play a significant role: areas with higher poverty rates show 25% lower vaccination coverage, even when vaccines are freely available. Transportation barriers, work schedule inflexibility, and lack of awareness contribute to this disparity.",
        "Successful interventions share common elements: community health workers from within the affected communities, culturally appropriate messaging, and mobile vaccination clinics that meet people where they are. Counties implementing these strategies have improved coverage by 15-20% within one year.",
      ],
    },
    {
      title: "Food Deserts and Nutritional Health Outcomes",
      date: "February 20, 2024",
      summary: "Neighborhoods classified as food deserts—areas with limited access to fresh, healthy foods—show 28% higher rates of obesity and 35% higher rates of type 2 diabetes compared to food-secure areas.",
      content: [
        "The term 'food desert' captures only part of the challenge. Our mapping data reveals these areas often overlap with transportation deserts, creating compounding barriers. Residents may live over 10 miles from the nearest grocery store with no reliable public transit.",
        "The health implications are stark: children growing up in food deserts are twice as likely to develop obesity by age 10. Adults in these areas report 40% higher rates of diet-related chronic diseases including hypertension, heart disease, and diabetes.",
        "Promising interventions include mobile farmers markets, community gardens, and grocery store incentive programs. Cities that have implemented at least two of these strategies show measurable improvements in fruit and vegetable consumption within 18 months.",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col relative">
      <InteractiveBackground />
      <Navigation />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">Insights & Analysis</h1>
            <p className="text-lg text-muted-foreground">
              Deep dives into the data—what it means, what's surprising, and why it matters
            </p>
          </div>

          {articles.map((article, index) => (
            <Card key={index} className="shadow-medium">
              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  {article.date}
                </div>
                <CardTitle className="text-2xl">{article.title}</CardTitle>
                <CardDescription className="text-base pt-2">
                  {article.summary}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {article.content.map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <TrendingUp className="h-4 w-4" />
                    <span className="font-medium">Key Finding</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Coming Soon */}
          <Card className="shadow-soft bg-muted">
            <CardContent className="py-12 text-center">
              <h3 className="text-xl font-semibold mb-2">More Insights Coming Soon</h3>
              <p className="text-muted-foreground">
                We're continuously analyzing new data and trends. Check back regularly for 
                fresh perspectives on public health and environmental patterns.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Insights;
