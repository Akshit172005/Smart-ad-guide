
import React from 'react';
import { UserRound, Smartphone, Wallet, PenTool, Calendar, MapPin } from 'lucide-react';
import AiInsightCard from './AiInsightCard';

const AiInsightsSection = () => {
  const insights = [
    {
      icon: UserRound,
      title: "Audience Targeting",
      description: "Target age 18–24 in Delhi and Mumbai — 32% higher engagement rate for eco-friendly products.",
      color: "bg-brand-purple/20 text-brand-purple"
    },
    {
      icon: Smartphone,
      title: "Platform Recommendation",
      description: "Instagram Reels perform 2.1x better than Facebook for your category. Focus short-form content.",
      color: "bg-brand-blue/20 text-brand-blue"
    },
    {
      icon: Wallet,
      title: "Budget Allocation",
      description: "Allocate ₹35,000 to search ads, ₹15,000 to retargeting. This combo works best for retail brands.",
      color: "bg-brand-indigo/20 text-brand-indigo"
    },
    {
      icon: PenTool,
      title: "Ad Copy Suggestion",
      description: "Emotional headlines like 'Help your skin feel alive again' work 28% better than technical ones.",
      color: "bg-brand-pink/20 text-brand-pink"
    },
    {
      icon: Calendar,
      title: "Campaign Timing",
      description: "Launch ads on 1st and 15th of every month. Conversion peaks seen on these days.",
      color: "bg-brand-teal/20 text-brand-teal"
    },
    {
      icon: MapPin,
      title: "Regional Trends",
      description: "South India reacts better to 'natural' keywords, while North prefers 'affordable' keywords.",
      color: "bg-brand-purple/20 text-brand-purple"
    }
  ];

  return (
    <section className="py-20 animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Your AI-Powered Campaign Insights
          </h2>
          <p className="text-gray-400 text-lg">
            Data-driven recommendations to supercharge your marketing
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {insights.map((insight, index) => (
            <AiInsightCard
              key={index}
              icon={insight.icon}
              title={insight.title}
              description={insight.description}
              color={insight.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AiInsightsSection;
