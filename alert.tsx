
import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface AiInsightCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

const AiInsightCard = ({ icon: Icon, title, description, color }: AiInsightCardProps) => {
  return (
    <Card className="glass-dark hover:scale-105 transition-all duration-300">
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className={`${color} p-2 rounded-xl`}>
            <Icon className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
        <p className="text-gray-300">{description}</p>
      </div>
    </Card>
  );
};

export default AiInsightCard;
