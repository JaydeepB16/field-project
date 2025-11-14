import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

const Survey = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Survey submitted!",
      description: "Thank you for your valuable feedback. Your response helps us improve.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">User Feedback Survey</h1>
            <p className="text-lg text-muted-foreground">
              Help us improve DataObservatory by sharing your experience and insights. 
              Your feedback shapes how we present and analyze data.
            </p>
          </div>

          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle>Tell Us About Your Experience</CardTitle>
              <CardDescription>
                This survey takes about 3-5 minutes. All responses are confidential.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Demographics */}
                <div className="space-y-2">
                  <Label htmlFor="occupation">What best describes you?</Label>
                  <Input 
                    id="occupation" 
                    placeholder="e.g., Researcher, Student, Health Professional" 
                  />
                </div>

                {/* Usage Frequency */}
                <div className="space-y-3">
                  <Label>How often do you interact with public health or environmental data?</Label>
                  <RadioGroup defaultValue="sometimes">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="daily" id="daily" />
                      <Label htmlFor="daily" className="font-normal">Daily</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="weekly" id="weekly" />
                      <Label htmlFor="weekly" className="font-normal">Weekly</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="monthly" id="monthly" />
                      <Label htmlFor="monthly" className="font-normal">Monthly</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="rarely" id="rarely" />
                      <Label htmlFor="rarely" className="font-normal">Rarely</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Interest Areas */}
                <div className="space-y-3">
                  <Label>Which topics interest you most? (Select all that apply)</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="disease" />
                      <Label htmlFor="disease" className="font-normal">Disease Trends</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="air" />
                      <Label htmlFor="air" className="font-normal">Air Quality</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="climate" />
                      <Label htmlFor="climate" className="font-normal">Climate Change</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="demographics" />
                      <Label htmlFor="demographics" className="font-normal">Health Demographics</Label>
                    </div>
                  </div>
                </div>

                {/* Usefulness Rating */}
                <div className="space-y-3">
                  <Label>How useful do you find our visualizations?</Label>
                  <RadioGroup defaultValue="useful">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="very-useful" id="very-useful" />
                      <Label htmlFor="very-useful" className="font-normal">Very Useful</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="useful" id="useful" />
                      <Label htmlFor="useful" className="font-normal">Useful</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="neutral" id="neutral" />
                      <Label htmlFor="neutral" className="font-normal">Neutral</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="not-useful" id="not-useful" />
                      <Label htmlFor="not-useful" className="font-normal">Not Very Useful</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Open Feedback */}
                <div className="space-y-2">
                  <Label htmlFor="suggestions">What features or data would you like to see added?</Label>
                  <Textarea 
                    id="suggestions" 
                    placeholder="Share your ideas and suggestions..."
                    className="min-h-[100px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="challenges">What challenges do you face when working with health/environmental data?</Label>
                  <Textarea 
                    id="challenges" 
                    placeholder="Help us understand your pain points..."
                    className="min-h-[100px]"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full md:w-auto">
                  Submit Survey
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="text-center text-sm text-muted-foreground">
            <p>Your responses help us create better tools for data transparency and public understanding.</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Survey;
