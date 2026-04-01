
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CampaignProvider } from "@/context/CampaignContext";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import AiDemo from "./pages/AiDemo";
import AiAssistant from "./pages/AiAssistant";
import MarketingTypes from "./pages/MarketingTypes";
import Login from "./pages/Login";
import PricingPage from "./pages/PricingPage";
import CampaignCreation from "./pages/CampaignCreation";
import Analytics from "./pages/Analytics";
import PostCampaignAnalysis from "./pages/PostCampaignAnalysis";
import Settings from "./pages/Settings";
import Campaigns from "./pages/Campaigns";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CampaignProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/ai-demo" element={<AiDemo />} />
            <Route path="/ai-assistant" element={<AiAssistant />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/marketing-types" element={<MarketingTypes />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/campaign/create" element={<CampaignCreation />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/post-campaign" element={<PostCampaignAnalysis />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/campaigns" element={<Campaigns />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </CampaignProvider>
  </QueryClientProvider>
);

export default App;
