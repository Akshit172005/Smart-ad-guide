
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';

const industries = [
  'E-commerce', 'Real Estate', 'Healthcare', 'Education', 
  'Technology', 'Finance', 'Travel', 'Food & Beverage', 
  'Fashion', 'Entertainment', 'Manufacturing', 'Other'
];

const adTypes = [
  { id: 'tv', label: 'TV Ads' },
  { id: 'billboard', label: 'Billboard Ads' },
  { id: 'social', label: 'Social Media Ads' },
  { id: 'phone', label: 'Phone Ads (SMS & Call)' },
  { id: 'youtube', label: 'YouTube & Video Ads' },
  { id: 'email', label: 'Email Marketing' },
  { id: 'print', label: 'Print Ads' }
];

const AdPreferencesForm: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [industry, setIndustry] = useState<string>('');
  const [targetAgeGroup, setTargetAgeGroup] = useState<string>('');
  const [targetLocation, setTargetLocation] = useState<string>('');
  const [budget, setBudget] = useState<string>('');
  const [selectedAdTypes, setSelectedAdTypes] = useState<string[]>([]);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  
  const handleAdTypeChange = (adType: string) => {
    setSelectedAdTypes(prev => {
      if (prev.includes(adType)) {
        return prev.filter(type => type !== adType);
      } else {
        return [...prev, adType];
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!industry || !targetAgeGroup || !targetLocation || !budget || selectedAdTypes.length === 0) {
      toast({
        title: "Please fill all required fields",
        variant: "destructive"
      });
      return;
    }
    
    // Set form as submitted (will show sample campaigns)
    setIsFormSubmitted(true);
    
    toast({
      title: "Preferences saved!",
      description: "Generating personalized ad recommendations..."
    });
    
    // In a real app, you would send this data to your backend
    console.log({
      industry,
      targetAgeGroup,
      targetLocation,
      budget,
      selectedAdTypes
    });
    
    // After short delay, scroll to the generated examples
    setTimeout(() => {
      document.getElementById('sample-campaigns')?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  };
  
  const handleContinueToDashboard = () => {
    navigate('/dashboard');
    toast({
      title: "Welcome to your dashboard",
      description: "You're all set to create your first campaign!"
    });
  };
  
  return (
    <div className="container mx-auto px-4 max-w-4xl">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold mb-4">Tell Us About Your Ad Preferences</h2>
        <p className="text-gray-600">
          Help us customize your experience by providing some information about your advertising needs.
        </p>
      </div>
      
      {!isFormSubmitted ? (
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-4">
            <div>
              <Label htmlFor="industry">What industry is your business in?</Label>
              <Select value={industry} onValueChange={setIndustry}>
                <SelectTrigger id="industry">
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((ind) => (
                    <SelectItem key={ind} value={ind}>
                      {ind}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="targetAge">What age group are you targeting?</Label>
              <RadioGroup value={targetAgeGroup} onValueChange={setTargetAgeGroup}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="18-24" id="age-18-24" />
                    <Label htmlFor="age-18-24">18-24</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="25-34" id="age-25-34" />
                    <Label htmlFor="age-25-34">25-34</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="35-44" id="age-35-44" />
                    <Label htmlFor="age-35-44">35-44</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="45+" id="age-45-plus" />
                    <Label htmlFor="age-45-plus">45+</Label>
                  </div>
                </div>
              </RadioGroup>
            </div>
            
            <div>
              <Label htmlFor="targetLocation">Target Location</Label>
              <Input
                id="targetLocation"
                value={targetLocation}
                onChange={(e) => setTargetLocation(e.target.value)}
                placeholder="City, State, or Country"
              />
            </div>
            
            <div>
              <Label htmlFor="budget">Ad Budget</Label>
              <RadioGroup value={budget} onValueChange={setBudget}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                  <div className="border rounded-lg p-4 cursor-pointer transition-colors hover:border-brand-purple hover:bg-brand-purple/5">
                    <RadioGroupItem value="low" id="budget-low" className="sr-only" />
                    <Label htmlFor="budget-low" className="cursor-pointer flex flex-col items-center">
                      <span className="text-lg font-medium">Low</span>
                      <span className="text-sm text-gray-500">Under ₹25,000/month</span>
                    </Label>
                  </div>
                  <div className="border rounded-lg p-4 cursor-pointer transition-colors hover:border-brand-purple hover:bg-brand-purple/5">
                    <RadioGroupItem value="medium" id="budget-medium" className="sr-only" />
                    <Label htmlFor="budget-medium" className="cursor-pointer flex flex-col items-center">
                      <span className="text-lg font-medium">Medium</span>
                      <span className="text-sm text-gray-500">₹25,000 - ₹1,00,000/month</span>
                    </Label>
                  </div>
                  <div className="border rounded-lg p-4 cursor-pointer transition-colors hover:border-brand-purple hover:bg-brand-purple/5">
                    <RadioGroupItem value="high" id="budget-high" className="sr-only" />
                    <Label htmlFor="budget-high" className="cursor-pointer flex flex-col items-center">
                      <span className="text-lg font-medium">High</span>
                      <span className="text-sm text-gray-500">₹1,00,000+/month</span>
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>
            
            <div>
              <Label className="mb-2 block">Preferred Ad Types (Select at least one)</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-2">
                {adTypes.map((type) => (
                  <div 
                    key={type.id}
                    className={`flex items-center border rounded-lg p-3 cursor-pointer transition-colors hover:border-brand-purple ${
                      selectedAdTypes.includes(type.id) ? 'border-brand-purple bg-brand-purple/10' : ''
                    }`}
                  >
                    <Checkbox
                      id={`ad-type-${type.id}`}
                      checked={selectedAdTypes.includes(type.id)}
                      onCheckedChange={() => handleAdTypeChange(type.id)}
                    />
                    <Label htmlFor={`ad-type-${type.id}`} className="ml-2 cursor-pointer flex-1">
                      {type.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex justify-center pt-4">
            <Button 
              type="submit" 
              size="lg" 
              className="bg-gradient-to-r from-brand-purple to-brand-blue px-8"
            >
              Generate Ad Recommendations
            </Button>
          </div>
        </form>
      ) : (
        <div id="sample-campaigns" className="animate-fade-in">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Your Personalized Ad Recommendations</h3>
            <p className="text-gray-600">
              Based on your preferences, we've generated these sample campaigns tailored to your industry and audience.
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2">
            {/* Sample Campaign Cards - These would be dynamically generated based on user preferences */}
            {selectedAdTypes.includes('social') && (
              <Card>
                <CardContent className="p-6">
                  <div className="mb-4">
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">Social Media</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Targeted Instagram Campaign</h3>
                  <p className="text-gray-600 mb-4">
                    AI-optimized content for Instagram targeting {targetAgeGroup} year olds in {targetLocation} interested in {industry.toLowerCase()}.
                  </p>
                  <div className="bg-gray-100 p-4 rounded-lg mb-4">
                    <p className="italic text-gray-700">
                      "Discover the future of {industry} today! Limited time offer for {targetLocation} residents."
                    </p>
                  </div>
                  <div className="text-sm text-gray-500">
                    <p>Estimated reach: 15,000 - 25,000 users</p>
                    <p>Expected engagement rate: 4.2%</p>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {selectedAdTypes.includes('youtube') && (
              <Card>
                <CardContent className="p-6">
                  <div className="mb-4">
                    <span className="inline-block bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-0.5 rounded">YouTube</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Pre-roll Video Campaign</h3>
                  <p className="text-gray-600 mb-4">
                    15-second skippable ads targeting {industry} enthusiasts on relevant YouTube channels.
                  </p>
                  <div className="bg-gray-100 p-4 rounded-lg mb-4">
                    <p className="italic text-gray-700">
                      "Our AI suggests a demonstration-focused video highlighting your unique value proposition for {targetAgeGroup} viewers."
                    </p>
                  </div>
                  <div className="text-sm text-gray-500">
                    <p>Estimated views: 50,000 - 75,000</p>
                    <p>Expected click-through rate: 2.8%</p>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {selectedAdTypes.includes('email') && (
              <Card>
                <CardContent className="p-6">
                  <div className="mb-4">
                    <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">Email</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Personalized Email Sequence</h3>
                  <p className="text-gray-600 mb-4">
                    3-part email campaign with AI-written copy tailored to your {industry} audience.
                  </p>
                  <div className="bg-gray-100 p-4 rounded-lg mb-4">
                    <p className="italic text-gray-700">
                      "Subject: Exclusive {industry} Insights for {targetLocation} Professionals"
                    </p>
                  </div>
                  <div className="text-sm text-gray-500">
                    <p>Estimated open rate: 22%</p>
                    <p>Expected conversion rate: 3.5%</p>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {selectedAdTypes.includes('billboard') && (
              <Card>
                <CardContent className="p-6">
                  <div className="mb-4">
                    <span className="inline-block bg-orange-100 text-orange-800 text-xs font-semibold px-2.5 py-0.5 rounded">Billboard</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Strategic Billboard Placement</h3>
                  <p className="text-gray-600 mb-4">
                    Premium billboard locations in {targetLocation} with high visibility for your {industry} audience.
                  </p>
                  <div className="bg-gray-100 p-4 rounded-lg mb-4">
                    <p className="italic text-gray-700">
                      "Our AI suggests a bold, minimal design with a clear call to action for maximum impact."
                    </p>
                  </div>
                  <div className="text-sm text-gray-500">
                    <p>Estimated daily impressions: 35,000</p>
                    <p>Optimal locations: 5 identified</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
          
          <div className="mt-10 text-center">
            <p className="text-gray-600 mb-6">
              These are just a few examples of what our AI can generate for your business. 
              Ready to explore more and launch your first campaign?
            </p>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-brand-purple to-brand-blue px-8"
              onClick={handleContinueToDashboard}
            >
              Continue to Dashboard
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdPreferencesForm;
