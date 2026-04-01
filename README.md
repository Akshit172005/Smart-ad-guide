
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Logo from '@/components/ui/Logo';
import { Tv, MapPin, Share2, MessageSquare, Mail, Users } from 'lucide-react';

const MarketingTypes: React.FC = () => {
  const navigate = useNavigate();
  
  const handleStartCampaign = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <Logo />
          
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 rounded-full bg-brand-purple text-white flex items-center justify-center">
              U
            </div>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">AI-Powered Marketing Solutions</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our range of AI-optimized marketing channels to reach your audience effectively.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="feature-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 bg-brand-purple/10 rounded-lg flex items-center justify-center shrink-0">
                    <Tv className="h-7 w-7 text-brand-purple" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">TV & Video Ads</h3>
                    <p className="text-gray-600 mb-4">
                      Our AI suggests optimal channels & times for video ads with real-time audience engagement tracking.
                    </p>
                    <div className="bg-gray-100 p-4 rounded-lg mb-4">
                      <p className="text-sm font-medium mb-2">AI-Powered Features:</p>
                      <ul className="text-sm space-y-2">
                        <li>• Optimal ad slot recommendation across TV and OTT platforms</li>
                        <li>• Viewer engagement prediction by time slot and program</li>
                        <li>• Video content optimization based on audience preferences</li>
                        <li>• Real-time performance tracking with adjustment suggestions</li>
                      </ul>
                    </div>
                    <div className="bg-brand-purple/5 p-4 rounded-lg">
                      <p className="text-sm font-medium text-brand-purple mb-1">Success Example:</p>
                      <p className="text-sm text-gray-700">
                        An e-commerce brand saw a 47% increase in conversions when our AI recommended specific prime-time slots on streaming platforms based on their target audience viewing patterns.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="feature-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 bg-brand-blue/10 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="h-7 w-7 text-brand-blue" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Billboard & Outdoor Ads</h3>
                    <p className="text-gray-600 mb-4">
                      AI picks the best locations for maximum exposure and tracks foot traffic and ad performance.
                    </p>
                    <div className="bg-gray-100 p-4 rounded-lg mb-4">
                      <p className="text-sm font-medium mb-2">AI-Powered Features:</p>
                      <ul className="text-sm space-y-2">
                        <li>• Location analysis based on foot traffic and target demographics</li>
                        <li>• Performance forecasting for different billboard locations</li>
                        <li>• Digital billboard content optimization based on time and day</li>
                        <li>• Integration with mobile location data to measure effectiveness</li>
                      </ul>
                    </div>
                    <div className="bg-brand-blue/5 p-4 rounded-lg">
                      <p className="text-sm font-medium text-brand-blue mb-1">Success Example:</p>
                      <p className="text-sm text-gray-700">
                        A luxury retailer increased store visits by 32% after our AI identified high-potential billboard locations based on the movement patterns of their ideal customer profile.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="feature-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 bg-brand-indigo/10 rounded-lg flex items-center justify-center shrink-0">
                    <Share2 className="h-7 w-7 text-brand-indigo" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Social Media Ads</h3>
                    <p className="text-gray-600 mb-4">
                      AI helps create tailored ad copies and visuals, optimizing targeting & A/B tests for higher engagement.
                    </p>
                    <div className="bg-gray-100 p-4 rounded-lg mb-4">
                      <p className="text-sm font-medium mb-2">AI-Powered Features:</p>
                      <ul className="text-sm space-y-2">
                        <li>• Multi-platform campaign coordination (Facebook, Instagram, LinkedIn, TikTok)</li>
                        <li>• AI-generated ad copy and creative assets customized for each platform</li>
                        <li>• Automated A/B testing with real-time optimization</li>
                        <li>• Demographic and interest-based targeting refinement</li>
                      </ul>
                    </div>
                    <div className="bg-brand-indigo/5 p-4 rounded-lg">
                      <p className="text-sm font-medium text-brand-indigo mb-1">Success Example:</p>
                      <p className="text-sm text-gray-700">
                        A fashion brand achieved a 3.8x return on ad spend after our AI optimized their Instagram campaign, auto-generating visuals and copy that resonated with different customer segments.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="feature-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 bg-brand-pink/10 rounded-lg flex items-center justify-center shrink-0">
                    <MessageSquare className="h-7 w-7 text-brand-pink" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Phone Ads (SMS & Call-based)</h3>
                    <p className="text-gray-600 mb-4">
                      Personalized SMS & voice call campaigns with AI predicting user response & engagement.
                    </p>
                    <div className="bg-gray-100 p-4 rounded-lg mb-4">
                      <p className="text-sm font-medium mb-2">AI-Powered Features:</p>
                      <ul className="text-sm space-y-2">
                        <li>• Personalized message content based on customer purchase history</li>
                        <li>• Optimal timing prediction for highest open and response rates</li>
                        <li>• Automated conversation flows for voice campaigns</li>
                        <li>• Sentiment analysis and response optimization</li>
                      </ul>
                    </div>
                    <div className="bg-brand-pink/5 p-4 rounded-lg">
                      <p className="text-sm font-medium text-brand-pink mb-1">Success Example:</p>
                      <p className="text-sm text-gray-700">
                        An online retailer recovered 28% of abandoned carts using AI-timed SMS campaigns that delivered personalized messages based on individual browsing behavior.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="feature-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 bg-brand-teal/10 rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="h-7 w-7 text-brand-teal" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Email Marketing Ads</h3>
                    <p className="text-gray-600 mb-4">
                      AI automates personalized email campaigns based on user behavior and optimizes subject lines and content.
                    </p>
                    <div className="bg-gray-100 p-4 rounded-lg mb-4">
                      <p className="text-sm font-medium mb-2">AI-Powered Features:</p>
                      <ul className="text-sm space-y-2">
                        <li>• AI-generated subject lines with open rate prediction</li>
                        <li>• Personalized content based on individual user behavior</li>
                        <li>• Optimal send time calculation for maximum engagement</li>
                        <li>• Automated email sequence optimization based on response patterns</li>
                      </ul>
                    </div>
                    <div className="bg-brand-teal/5 p-4 rounded-lg">
                      <p className="text-sm font-medium text-brand-teal mb-1">Success Example:</p>
                      <p className="text-sm text-gray-700">
                        A SaaS company increased their email open rates by 57% and conversions by 23% after implementing AI-generated subject lines and content personalization.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="feature-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 bg-brand-purple/10 rounded-lg flex items-center justify-center shrink-0">
                    <Users className="h-7 w-7 text-brand-purple" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Influencer & Affiliate Marketing</h3>
                    <p className="text-gray-600 mb-4">
                      AI helps find the best influencers for your brand and predicts ROI for collaborations.
                    </p>
                    <div className="bg-gray-100 p-4 rounded-lg mb-4">
                      <p className="text-sm font-medium mb-2">AI-Powered Features:</p>
                      <ul className="text-sm space-y-2">
                        <li>• Influencer matching based on brand alignment and audience demographics</li>
                        <li>• Performance prediction and ROI forecasting for influencer partnerships</li>
                        <li>• Automated affiliate program optimization and tracking</li>
                        <li>• Content performance analysis across partner channels</li>
                      </ul>
                    </div>
                    <div className="bg-brand-purple/5 p-4 rounded-lg">
                      <p className="text-sm font-medium text-brand-purple mb-1">Success Example:</p>
                      <p className="text-sm text-gray-700">
                        A fitness brand increased their conversion rate by 42% after our AI identified micro-influencers whose audience closely matched their ideal customer profile.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-brand-purple to-brand-blue px-8 py-6 text-lg"
              onClick={handleStartCampaign}
            >
              Start Creating Your First Campaign
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MarketingTypes;
