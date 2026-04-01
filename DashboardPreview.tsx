
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { AdRecommendationData } from '@/types/adRecommendation';

interface AdDataUploaderProps {
  onDataUploaded?: (data: AdRecommendationData[]) => void;
}

const AdDataUploader: React.FC<AdDataUploaderProps> = ({ onDataUploaded }) => {
  const [csvData, setCsvData] = useState<string>('');
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const { toast } = useToast();
  
  const handleUploadData = () => {
    if (!csvData.trim()) {
      toast({
        title: "No data provided",
        description: "Please enter CSV data to upload.",
        variant: "destructive"
      });
      return;
    }
    
    setIsUploading(true);
    
    try {
      // Parse CSV data
      const lines = csvData.trim().split('\n');
      if (lines.length < 2) {
        throw new Error('CSV data must contain headers and at least one row');
      }
      
      // Extract headers
      const headers = lines[0].split('\t');
      
      // Map CSV rows to AdRecommendationData objects
      const data: AdRecommendationData[] = [];
      
      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split('\t');
        if (values.length !== headers.length) continue;
        
        const row: any = {};
        headers.forEach((header, index) => {
          const value = values[index];
          
          switch (header) {
            case 'Product':
              row.product = value;
              break;
            case 'Platform':
              row.platform = value;
              break;
            case 'Country':
              row.country = value;
              break;
            case 'Ad Format':
              row.adFormat = value;
              break;
            case 'Recommended Time':
              row.recommendedTime = value;
              break;
            case 'Budget (INR)':
              row.budget = parseFloat(value);
              break;
            case 'Impressions':
              row.impressions = parseInt(value, 10);
              break;
            case 'Clicks':
              row.clicks = parseInt(value, 10);
              break;
            case 'CTR (%)':
              row.ctr = parseFloat(value);
              break;
          }
        });
        
        if (row.product && row.platform && row.country) {
          data.push(row as AdRecommendationData);
        }
      }
      
      // Update data store
      if (onDataUploaded) {
        onDataUploaded(data);
      }
      
      // Store in localStorage for demo purposes
      localStorage.setItem('adRecommendationData', JSON.stringify(data));
      
      toast({
        title: "Data Uploaded Successfully",
        description: `Processed ${data.length} records.`
      });
      
      setCsvData('');
    } catch (error) {
      toast({
        title: "Error Processing Data",
        description: error instanceof Error ? error.message : "Unknown error occurred",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
    }
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Ad Performance Data</CardTitle>
        <CardDescription>
          Paste tab-separated data to update the recommendation engine
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="csv-data">Paste TSV Data Here</Label>
          <Textarea
            id="csv-data"
            placeholder="Product\tPlatform\tCountry\tAd Format\tRecommended Time\tBudget (INR)\tImpressions\tClicks\tCTR (%)"
            value={csvData}
            onChange={(e) => setCsvData(e.target.value)}
            className="min-h-[200px] font-mono text-sm"
          />
          <p className="text-xs text-gray-500">
            Expected columns: Product, Platform, Country, Ad Format, Recommended Time, Budget (INR), Impressions, Clicks, CTR (%)
          </p>
        </div>
        
        <div className="flex justify-end">
          <Button
            onClick={handleUploadData}
            disabled={isUploading}
            className="bg-brand-purple hover:bg-brand-purple/90"
          >
            {isUploading ? 'Processing...' : 'Upload Data'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AdDataUploader;
