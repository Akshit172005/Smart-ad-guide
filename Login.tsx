
import React, { createContext, useState, useContext, useEffect } from 'react';

export interface Campaign {
  id: number;
  name: string;
  platform: string;
  status: string;
  budget: number;
  impressions: number;
  clicks: number;
  ctr: number;
}

interface CampaignContextType {
  campaigns: Campaign[];
  addCampaign: (campaign: Omit<Campaign, 'id'>) => void;
  addMultipleCampaigns: (campaigns: Omit<Campaign, 'id'>[]) => void;
  campaignStats: {
    activeCampaigns: number;
    totalImpressions: number;
    totalClicks: number;
    conversionRate: number;
  };
}

const CampaignContext = createContext<CampaignContextType | undefined>(undefined);

export const useCampaigns = () => {
  const context = useContext(CampaignContext);
  if (context === undefined) {
    throw new Error('useCampaigns must be used within a CampaignProvider');
  }
  return context;
};

export const CampaignProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [campaignStats, setCampaignStats] = useState({
    activeCampaigns: 0,
    totalImpressions: 0,
    totalClicks: 0,
    conversionRate: 0,
  });

  // Calculate campaign statistics whenever campaigns change
  useEffect(() => {
    const activeCampaigns = campaigns.filter(campaign => campaign.status === 'Active').length;
    const totalImpressions = campaigns.reduce((sum, campaign) => sum + campaign.impressions, 0);
    const totalClicks = campaigns.reduce((sum, campaign) => sum + campaign.clicks, 0);
    const conversionRate = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;

    setCampaignStats({
      activeCampaigns,
      totalImpressions,
      totalClicks,
      conversionRate: parseFloat(conversionRate.toFixed(2)),
    });
  }, [campaigns]);

  const addCampaign = (campaign: Omit<Campaign, 'id'>) => {
    const newId = campaigns.length > 0 ? Math.max(...campaigns.map(c => c.id)) + 1 : 1;
    setCampaigns(prev => [...prev, { ...campaign, id: newId }]);
  };

  const addMultipleCampaigns = (newCampaigns: Omit<Campaign, 'id'>[]) => {
    let lastId = campaigns.length > 0 ? Math.max(...campaigns.map(c => c.id)) : 0;
    
    const campaignsWithIds = newCampaigns.map(campaign => {
      lastId++;
      return { ...campaign, id: lastId };
    });
    
    setCampaigns(prev => [...prev, ...campaignsWithIds]);
  };

  return (
    <CampaignContext.Provider value={{ 
      campaigns, 
      addCampaign, 
      addMultipleCampaigns, 
      campaignStats 
    }}>
      {children}
    </CampaignContext.Provider>
  );
};
