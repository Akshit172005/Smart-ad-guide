
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from '@/components/layout/Navbar';
import { CampaignType } from '@/utils/campaignDatasets';
import { useCampaigns } from '@/context/CampaignContext';

const CampaignCreation: React.FC = () => {
  const [campaignName, setCampaignName] = useState('');
  const [objective, setObjective] = useState('');
  const [ageGroup, setAgeGroup] = useState('');
  const [interests, setInterests] = useState('');
  const [gender, setGender] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('10000');
  const [duration, setDuration] = useState('14');
  const [campaignType, setCampaignType] = useState('');
  const [showAiSuggestions, setShowAiSuggestions] = useState(false);
  const [adFormat, setAdFormat] = useState('');
  const [recommendedTime, setRecommendedTime] = useState('');
  
  const { toast } = useToast();
  const navigate = useNavigate();
  const { addCampaign } = useCampaigns();

  const handleGenerateAiSuggestions = () => {
    if (!campaignName || !objective || !budget || !duration || !campaignType) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields including the campaign type to get AI suggestions.",
        variant: "destructive"
      });
      return;
    }
    
    // Simulate AI generating suggestions
    setShowAiSuggestions(true);
    toast({
      title: "AI Suggestions Generated",
      description: `Our AI has analyzed your inputs and generated ${campaignType} campaign recommendations.`,
    });
  };

  const handleCreateCampaign = () => {
    // Generate random numbers for impressions and clicks based on budget
    const budgetNum = parseInt(budget, 10);
    // Simulate impressions (around 1.2-1.8 impressions per rupee spent)
    const impressionMultiplier = 1.2 + Math.random() * 0.6;
    const impressions = Math.round(budgetNum * impressionMultiplier);
    
    // Calculate clicks based on platform CTR
    let ctr = 0;
    switch (campaignType) {
      case CampaignType.FACEBOOK:
      case "Facebook":
        ctr = 3.0;
        break;
      case CampaignType.INSTAGRAM:
      case "Instagram":
      case CampaignType.SOCIAL_MEDIA:
        ctr = 2.8;
        break;
      case CampaignType.YOUTUBE:
      case "YouTube":
        ctr = 2.5;
        break;
      case CampaignType.GOOGLE_ADS:
      case "Google Ads":
        ctr = 2.7;
        break;
      case "TikTok":
        ctr = 3.2;
        break;
      case "LinkedIn":
        ctr = 2.4;
        break;
      default:
        ctr = 2.6;
    }
    
    const clicks = Math.round((impressions * ctr) / 100);
    
    // Add the new campaign to the context
    addCampaign({
      name: campaignName,
      platform: campaignType,
      status: 'Active',
      budget: parseInt(budget, 10),
      impressions,
      clicks,
      ctr
    });
    
    toast({
      title: "Campaign Created",
      description: `Your AI-powered ${campaignType} campaign has been launched successfully!`,
    });
    
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-2">Create Your AI-Powered Campaign</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Let our AI guide you through the campaign creation process for optimal results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Campaign Details</CardTitle>
              <CardDescription>
                Enter your campaign information to get started
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="campaign-name">Campaign Name</Label>
                <Input 
                  id="campaign-name" 
                  placeholder="Enter campaign name" 
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="campaign-type">Campaign Type</Label>
                <Select 
                  value={campaignType} 
                  onValueChange={setCampaignType}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a campaign type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={CampaignType.TV}>{CampaignType.TV}</SelectItem>
                    <SelectItem value={CampaignType.BILLBOARD}>{CampaignType.BILLBOARD}</SelectItem>
                    <SelectItem value="Facebook">Facebook</SelectItem>
                    <SelectItem value="Instagram">Instagram</SelectItem>
                    <SelectItem value="YouTube">YouTube</SelectItem>
                    <SelectItem value="Google Ads">Google Ads</SelectItem>
                    <SelectItem value="TikTok">TikTok</SelectItem>
                    <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                    <SelectItem value={CampaignType.PHONE_SMS}>{CampaignType.PHONE_SMS}</SelectItem>
                    <SelectItem value={CampaignType.INFLUENCER}>{CampaignType.INFLUENCER}</SelectItem>
                    <SelectItem value={CampaignType.EMAIL}>{CampaignType.EMAIL}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="objective">Campaign Objective</Label>
                <Select 
                  value={objective} 
                  onValueChange={setObjective}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select an objective" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="awareness">Increase Awareness</SelectItem>
                    <SelectItem value="traffic">Drive Traffic</SelectItem>
                    <SelectItem value="sales">Boost Sales</SelectItem>
                    <SelectItem value="leads">Generate Leads</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="age-group">Target Age Group</Label>
                  <Select 
                    value={ageGroup} 
                    onValueChange={setAgeGroup}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select age range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="18-24">18-24 years</SelectItem>
                      <SelectItem value="25-34">25-34 years</SelectItem>
                      <SelectItem value="35-44">35-44 years</SelectItem>
                      <SelectItem value="45-54">45-54 years</SelectItem>
                      <SelectItem value="55+">55+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Target Gender</Label>
                  <Select 
                    value={gender} 
                    onValueChange={setGender}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All genders</SelectItem>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="ad-format">Ad Format</Label>
                  <Select 
                    value={adFormat} 
                    onValueChange={setAdFormat}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select ad format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Image">Image</SelectItem>
                      <SelectItem value="Video">Video</SelectItem>
                      <SelectItem value="Carousel">Carousel</SelectItem>
                      <SelectItem value="Story">Story</SelectItem>
                      <SelectItem value="Banner">Banner</SelectItem>
                      <SelectItem value="Short Reels">Short Reels</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recommended-time">Recommended Time</Label>
                  <Select 
                    value={recommendedTime} 
                    onValueChange={setRecommendedTime}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select recommended time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9AM-12PM">9AM-12PM</SelectItem>
                      <SelectItem value="12PM-3PM">12PM-3PM</SelectItem>
                      <SelectItem value="3PM-6PM">3PM-6PM</SelectItem>
                      <SelectItem value="6PM-9PM">6PM-9PM</SelectItem>
                      <SelectItem value="9PM-12AM">9PM-12AM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="interests">Target Interests</Label>
                <Input 
                  id="interests" 
                  placeholder="E.g., Technology, Fashion, Sports" 
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Target Location</Label>
                <Input 
                  id="location" 
                  placeholder="E.g., Mumbai, Delhi, Bangalore" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label htmlFor="budget">Budget (₹)</Label>
                  <span className="text-sm font-medium">₹{parseInt(budget).toLocaleString()}</span>
                </div>
                <Input 
                  id="budget" 
                  type="number" 
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  min="1000"
                  step="1000"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label htmlFor="duration">Duration (Days)</Label>
                  <span className="text-sm font-medium">{duration} days</span>
                </div>
                <Input 
                  id="duration" 
                  type="number" 
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  min="1"
                  max="90"
                />
              </div>

              <Button 
                onClick={handleGenerateAiSuggestions} 
                className="flex-1 bg-brand-purple hover:bg-brand-purple/90 w-full"
              >
                Generate AI Suggestions
              </Button>
            </CardContent>
          </Card>

          {showAiSuggestions && (
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>AI-Generated Suggestions for {campaignType}</CardTitle>
                <CardDescription>
                  Based on your inputs, our AI recommends the following strategies
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {campaignType === CampaignType.TV && (
                  <>
                    <div className="bg-slate-50 p-4 rounded-lg border">
                      <h3 className="font-medium mb-2">TV Ad Copy Suggestion</h3>
                      <p className="text-gray-700">
                        "Create a 30-second ad spot during prime time shows with a clear call-to-action. Focus on emotional storytelling that resonates with {ageGroup} age group viewers."
                      </p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg border">
                      <h3 className="font-medium mb-2">Broadcast Strategy</h3>
                      <p className="text-gray-700">
                        AI recommends allocating 60% of budget to weekday prime time slots and 40% to weekend afternoon programming for optimal reach.
                      </p>
                    </div>
                  </>
                )}

                {campaignType === CampaignType.SOCIAL_MEDIA && (
                  <>
                    <div className="bg-slate-50 p-4 rounded-lg border">
                      <h3 className="font-medium mb-2">Platform Recommendation</h3>
                      <p className="text-gray-700">
                        Our AI suggests focusing 70% of budget on Instagram and 30% on Facebook for this target demographic and interests.
                      </p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg border">
                      <h3 className="font-medium mb-2">Content Strategy</h3>
                      <p className="text-gray-700">
                        Short-form video content with engaging visuals performs best for your selected interests. Include interactive elements like polls and questions.
                      </p>
                    </div>
                  </>
                )}

                {campaignType === CampaignType.BILLBOARD && (
                  <>
                    <div className="bg-slate-50 p-4 rounded-lg border">
                      <h3 className="font-medium mb-2">Location Strategy</h3>
                      <p className="text-gray-700">
                        AI recommends high-traffic urban locations in {location} with focus on areas frequented by {ageGroup} age group.
                      </p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg border">
                      <h3 className="font-medium mb-2">Design Approach</h3>
                      <p className="text-gray-700">
                        Use bold, minimal design with no more than 7 words. Include a clear QR code for digital engagement tracking.
                      </p>
                    </div>
                  </>
                )}

                {campaignType === CampaignType.PHONE_SMS && (
                  <>
                    <div className="bg-slate-50 p-4 rounded-lg border">
                      <h3 className="font-medium mb-2">Messaging Strategy</h3>
                      <p className="text-gray-700">
                        AI recommends personalized SMS campaigns with limited-time offers. Keep messages under 160 characters with clear call-to-action.
                      </p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg border">
                      <h3 className="font-medium mb-2">Timing Optimization</h3>
                      <p className="text-gray-700">
                        Schedule messages between 2 PM - 6 PM on weekdays for highest open and response rates for your target demographic.
                      </p>
                    </div>
                  </>
                )}

                {campaignType === CampaignType.EMAIL && (
                  <>
                    <div className="bg-slate-50 p-4 rounded-lg border">
                      <h3 className="font-medium mb-2">Email Subject Line</h3>
                      <p className="text-gray-700">
                        "Exclusive Offer: Special Deal Just for You" - AI suggests personalized subject lines with sense of exclusivity for higher open rates.
                      </p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg border">
                      <h3 className="font-medium mb-2">Content Strategy</h3>
                      <p className="text-gray-700">
                        Include visual elements, keep text concise, and place primary CTA button above the fold. A/B test 2-3 email variants.
                      </p>
                    </div>
                  </>
                )}

                {campaignType === CampaignType.INFLUENCER && (
                  <>
                    <div className="bg-slate-50 p-4 rounded-lg border">
                      <h3 className="font-medium mb-2">Influencer Selection</h3>
                      <p className="text-gray-700">
                        AI recommends working with micro-influencers (50K-100K followers) in the {interests} niche for better engagement and authenticity.
                      </p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg border">
                      <h3 className="font-medium mb-2">Content Direction</h3>
                      <p className="text-gray-700">
                        Focused storytelling content showing real product use and benefits performs better than promotional posts for your target audience.
                      </p>
                    </div>
                  </>
                )}

                <div className="bg-slate-50 p-4 rounded-lg border">
                  <h3 className="font-medium mb-2">Budget Allocation</h3>
                  <p className="text-gray-700">
                    For your ₹{budget} budget and {duration}-day campaign, AI recommends allocating 70% to content/placement, 20% to targeting, and 10% to analytics.
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border">
                  <h3 className="font-medium mb-2">Timing Strategy</h3>
                  <p className="text-gray-700">
                    For optimal results with your target audience, schedule your campaign to run during evenings (6 PM - 10 PM) and weekends.
                  </p>
                </div>

                <Button 
                  onClick={handleCreateCampaign} 
                  className="w-full bg-gradient-to-r from-brand-purple to-brand-blue text-white"
                >
                  Preview and Launch Your Campaign
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default CampaignCreation;
