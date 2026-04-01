
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const pricingPlans = [
  {
    id: 'basic',
    name: 'Basic Plan',
    price: '₹1,599',
    period: '/month',
    description: 'Perfect for individuals getting started with digital advertising.',
    features: [
      'AI-powered ad insights and recommendations',
      'Single-platform access (Choose Google or Facebook)',
      'Limited analytics and performance tracking',
      'Email support'
    ],
    popular: false
  },
  {
    id: 'pro',
    name: 'Pro Plan',
    price: '₹4,099',
    period: '/month',
    description: 'Great for growing businesses with multi-platform needs.',
    features: [
      'Everything in Basic plan',
      'Multi-platform integration (Google, Facebook, Instagram, TikTok, LinkedIn)',
      'AI-generated ad copy and budget optimization',
      'Detailed campaign insights and performance tracking',
      'Priority support'
    ],
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise Plan',
    price: '₹8,299',
    period: '/month',
    description: 'Comprehensive solution for established businesses.',
    features: [
      'Everything in Pro plan',
      'AI-driven custom ad strategies tailored for the business',
      'In-depth competitor analysis and market trend reports',
      'Dedicated AI consultant for personalized recommendations',
      '24/7 priority support'
    ],
    popular: false
  }
];

const PricingPlans: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    toast({
      title: "Plan selected",
      description: `You've selected the ${planId.charAt(0).toUpperCase() + planId.slice(1)} plan.`,
    });
  };

  const handleCheckout = () => {
    if (!selectedPlan) {
      toast({
        title: "Please select a plan",
        variant: "destructive"
      });
      return;
    }

    // In a real app, this would redirect to a payment processor
    toast({
      title: "Payment initiated",
      description: "Processing your subscription..."
    });

    // Simulate successful payment after 2 seconds
    setTimeout(() => {
      toast({
        title: "Payment successful!",
        description: "Your subscription has been activated.",
      });
      navigate('/marketing-types');
    }, 2000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Choose Your Plan</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Select the plan that best fits your business needs and start optimizing your ad campaigns today.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {pricingPlans.map((plan) => (
          <Card 
            key={plan.id}
            className={`pricing-card ${plan.popular ? 'pricing-card-popular' : ''} ${selectedPlan === plan.id ? 'ring-2 ring-brand-purple' : ''}`}
          >
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-gray-500">{plan.period}</span>
              </div>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              <Button 
                variant={selectedPlan === plan.id ? "default" : "outline"} 
                className={`w-full ${selectedPlan === plan.id ? 'bg-brand-purple hover:bg-brand-purple/90' : ''}`}
                onClick={() => handleSelectPlan(plan.id)}
              >
                {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
              </Button>
            </div>

            <div className="border-t p-6">
              <p className="font-medium mb-4">What's included:</p>
              <ul className="space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex">
                    <Check className="h-5 w-5 text-brand-purple shrink-0 mr-2" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex justify-center">
        <Button 
          size="lg" 
          className="bg-gradient-to-r from-brand-purple to-brand-blue px-8 py-6 text-lg"
          onClick={handleCheckout}
        >
          Select Plan & Start Your Campaign
        </Button>
      </div>
    </div>
  );
};

export default PricingPlans;
