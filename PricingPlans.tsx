
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useCampaigns } from '@/context/CampaignContext';

interface ImportCampaignsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ImportCampaignsModal: React.FC<ImportCampaignsModalProps> = ({ isOpen, onClose }) => {
  const [textData, setTextData] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { addMultipleCampaigns } = useCampaigns();
  const { toast } = useToast();

  const parseCampaignData = (data: string) => {
    try {
      // Split by lines and filter out empty lines
      const lines = data.trim().split('\n').filter(line => line.trim() !== '');
      
      // Remove header line if it exists
      const dataLines = lines[0].includes('Campaign') ? lines.slice(1) : lines;
      
      // Parse each line
      return dataLines.map(line => {
        const columns = line.split('\t');
        
        if (columns.length < 7) {
          throw new Error(`Invalid data format: Each line should have 7 columns (found ${columns.length})`);
        }
        
        return {
          name: columns[0].trim(),
          platform: columns[1].trim(),
          status: columns[2].trim(),
          budget: parseFloat(columns[3].trim()),
          impressions: parseInt(columns[4].trim(), 10),
          clicks: parseInt(columns[5].trim(), 10),
          ctr: parseFloat(columns[6].trim()),
        };
      });
    } catch (error) {
      console.error('Error parsing campaign data:', error);
      throw error;
    }
  };

  const handleImport = () => {
    if (!textData.trim()) {
      toast({
        title: "Empty data",
        description: "Please paste campaign data before importing.",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsProcessing(true);
      const campaigns = parseCampaignData(textData);
      addMultipleCampaigns(campaigns);
      
      toast({
        title: "Import successful",
        description: `${campaigns.length} campaigns have been imported successfully.`
      });
      
      setTextData('');
      onClose();
    } catch (error) {
      toast({
        title: "Import failed",
        description: "Failed to parse campaign data. Please check the format and try again.",
        variant: "destructive"
      });
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">Import Campaigns</DialogTitle>
        </DialogHeader>
        
        <div className="py-6">
          <p className="mb-3 text-sm text-gray-600">
            Paste your campaign data below. Each line should have the format:<br />
            Campaign Name, Platform, Status, Budget, Impressions, Clicks, CTR (%)
          </p>
          <Textarea
            placeholder="Paste campaign data here (tab-separated values)"
            value={textData}
            onChange={e => setTextData(e.target.value)}
            className="h-72 font-mono"
          />
          <div className="mt-2 text-sm text-gray-500">
            Make sure the data is tab-separated with 7 columns per row.
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button 
            onClick={handleImport} 
            disabled={isProcessing || !textData.trim()}
            className="bg-brand-purple hover:bg-brand-purple/90"
          >
            {isProcessing ? 'Processing...' : 'Import Campaigns'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
