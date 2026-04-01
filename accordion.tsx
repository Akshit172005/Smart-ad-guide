
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigate } from 'react-router-dom';
import { useCampaigns } from '@/context/CampaignContext';
import { BarChart, LineChart, PieChart } from '@/components/ui/chart';

export interface ChartDataItem {
  name: string;
  value: number;
}

const DashboardPreview: React.FC = () => {
  const navigate = useNavigate();
  const { campaigns, campaignStats } = useCampaigns();
  
  // Get the most recent campaigns for the table (up to 5)
  const recentCampaigns = [...campaigns].sort((a, b) => b.id - a.id).slice(0, 5);
  
  const handleCreateCampaign = () => {
    navigate('/campaign/create');
  };

  const handleCampaignClick = (id: number) => {
    navigate('/campaigns');
  };

  const handleAssistantButtonClick = (action: string) => {
    switch(action) {
      case 'create':
        navigate('/campaign/create');
        break;
      case 'optimize':
        navigate('/analytics');
        break;
      case 'generate':
        navigate('/ai-demo');
        break;
      case 'analyze':
        navigate('/post-campaign');
        break;
      default:
        break;
    }
  };

  // Prepare data for platform chart
  const getPlatformData = (): ChartDataItem[] => {
    const platforms: {[key: string]: number} = {};
    
    campaigns.forEach(campaign => {
      if (platforms[campaign.platform]) {
        platforms[campaign.platform]++;
      } else {
        platforms[campaign.platform] = 1;
      }
    });
    
    return Object.keys(platforms).map(platform => ({
      name: platform,
      value: platforms[platform]
    }));
  };
  
  const campaignStats2 = [
    { name: 'Active Campaigns', value: campaignStats.activeCampaigns.toString(), trend: '+1', color: 'text-green-500' },
    { name: 'Total Impressions', value: campaignStats.totalImpressions.toLocaleString(), trend: '+12.5%', color: 'text-green-500' },
    { name: 'Clicks', value: campaignStats.totalClicks.toLocaleString(), trend: '+8.3%', color: 'text-green-500' },
    { name: 'Conversion Rate', value: `${campaignStats.conversionRate.toFixed(1)}%`, trend: '+0.5%', color: 'text-green-500' },
  ];

  const aiSuggestions = [
    "Increase your Instagram ad budget by 15% to capitalize on current engagement trends",
    "Consider adding video content to your Facebook campaign for 30% higher engagement",
    "Optimize ad scheduling for your target demographic - data shows higher engagement on weekends",
    "Your audience responds better to lifestyle imagery than product-focused content"
  ];
  
  return (
    <div className="w-full">
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        {campaignStats2.map((stat, i) => (
          <Card key={i} className="shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} text-sm font-medium`}>
                  {stat.trend}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Tabs defaultValue="campaigns" className="mb-8">
        <TabsList className="mb-4">
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
        </TabsList>
        
        <TabsContent value="campaigns" className="space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Recent Campaigns</h3>
            <Button 
              className="bg-brand-purple"
              onClick={() => navigate('/campaigns')}
            >
              View All Campaigns
            </Button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Campaign
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Platform
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Budget
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Impressions
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Clicks
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    CTR
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentCampaigns.length > 0 ? (
                  recentCampaigns.map((campaign) => (
                    <tr 
                      key={campaign.id} 
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleCampaignClick(campaign.id)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium">{campaign.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {campaign.platform}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          {campaign.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        ₹{campaign.budget.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {campaign.impressions.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {campaign.clicks.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {campaign.ctr}%
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center">
                      No campaigns found. Import or create campaigns to see them here.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          <div className="flex justify-center mt-4">
            <Button 
              onClick={handleCreateCampaign} 
              className="bg-brand-purple hover:bg-brand-purple/90"
            >
              Create New Campaign
            </Button>
          </div>
        </TabsContent>
        
        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Performance Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              {campaigns.length > 0 ? (
                <div className="h-[300px]">
                  <BarChart 
                    data={campaigns.slice(0, 10).map(c => ({
                      name: c.name.slice(0, 15),
                      value: c.clicks
                    }))} 
                  />
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 mb-4">No campaign data available for analytics</p>
                  <Button 
                    className="bg-brand-purple" 
                    onClick={() => navigate('/campaigns')}
                  >
                    Import Campaigns
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="ai-insights">
          <Card>
            <CardHeader>
              <CardTitle>AI Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {aiSuggestions.map((suggestion, i) => (
                  <li key={i} className="bg-brand-purple/5 border border-brand-purple/20 p-4 rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="bg-brand-purple text-white p-2 rounded-full h-8 w-8 flex items-center justify-center text-sm">
                        AI
                      </div>
                      <p>{suggestion}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <Card className="mb-6">
        <CardHeader className="pb-2">
          <CardTitle>AI Campaign Assistant</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 rounded-lg p-4 flex items-start gap-4">
            <div className="bg-brand-purple text-white p-2 rounded-full h-10 w-10 flex items-center justify-center">
              AI
            </div>
            <div>
              <p className="mb-4">
                Welcome to your dashboard! I can help you optimize your campaigns, create new ad copy, or analyze your performance. What would you like to do today?
              </p>
              <div className="flex flex-wrap gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleAssistantButtonClick('create')}
                >
                  Create new campaign
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleAssistantButtonClick('optimize')}
                >
                  Optimize existing campaigns
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleAssistantButtonClick('generate')}
                >
                  Generate ad copy
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleAssistantButtonClick('analyze')}
                >
                  Analyze performance
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="bg-brand-purple/10 border border-brand-purple/20 rounded-lg p-6 text-center">
        <h3 className="text-xl font-bold mb-2 text-white">Ready to Launch Your First Campaign?</h3>
        <p className="text-white mb-4">
          Get started with your first AI-powered ad campaign and receive a bonus ad credit of ₹5,000!
        </p>
        <Button 
          className="bg-brand-purple hover:bg-brand-purple/90"
          onClick={handleCreateCampaign}
        >
          Create Campaign Now
        </Button>
      </div>
    </div>
  );
};

export default DashboardPreview;
