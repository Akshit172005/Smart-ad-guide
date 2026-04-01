
import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Campaign } from '@/context/CampaignContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Filter } from 'lucide-react';

interface CampaignsTableProps {
  campaigns: Campaign[];
}

export const CampaignsTable: React.FC<CampaignsTableProps> = ({ campaigns }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Campaign | null;
    direction: 'ascending' | 'descending';
  }>({
    key: null,
    direction: 'ascending'
  });
  
  const [platformFilter, setPlatformFilter] = useState<string | null>(null);

  // Get unique platforms for filtering
  const platforms = [...new Set(campaigns.map(campaign => campaign.platform))];

  // Handle sorting
  const requestSort = (key: keyof Campaign) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Apply filtering and sorting
  const filteredCampaigns = campaigns
    .filter(campaign => {
      const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPlatform = platformFilter ? campaign.platform === platformFilter : true;
      return matchesSearch && matchesPlatform;
    })
    .sort((a, b) => {
      if (!sortConfig.key) return 0;
      
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });

  return (
    <div>
      <div className="flex items-center justify-between p-4">
        <Input
          placeholder="Search campaigns..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              {platformFilter || "All Platforms"}
              <ChevronDown className="h-4 w-4 ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setPlatformFilter(null)}>
              All Platforms
            </DropdownMenuItem>
            {platforms.map(platform => (
              <DropdownMenuItem 
                key={platform} 
                onClick={() => setPlatformFilter(platform)}
              >
                {platform}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead 
              className="cursor-pointer"
              onClick={() => requestSort('name')}
            >
              Campaign {sortConfig.key === 'name' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </TableHead>
            <TableHead 
              className="cursor-pointer"
              onClick={() => requestSort('platform')}
            >
              Platform {sortConfig.key === 'platform' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </TableHead>
            <TableHead 
              className="cursor-pointer"
              onClick={() => requestSort('status')}
            >
              Status {sortConfig.key === 'status' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </TableHead>
            <TableHead 
              className="cursor-pointer text-right"
              onClick={() => requestSort('budget')}
            >
              Budget (₹) {sortConfig.key === 'budget' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </TableHead>
            <TableHead 
              className="cursor-pointer text-right"
              onClick={() => requestSort('impressions')}
            >
              Impressions {sortConfig.key === 'impressions' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </TableHead>
            <TableHead 
              className="cursor-pointer text-right"
              onClick={() => requestSort('clicks')}
            >
              Clicks {sortConfig.key === 'clicks' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </TableHead>
            <TableHead 
              className="cursor-pointer text-right"
              onClick={() => requestSort('ctr')}
            >
              CTR (%) {sortConfig.key === 'ctr' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredCampaigns.length > 0 ? (
            filteredCampaigns.map((campaign) => (
              <TableRow key={campaign.id}>
                <TableCell>{campaign.name}</TableCell>
                <TableCell>{campaign.platform}</TableCell>
                <TableCell>
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    {campaign.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">₹{campaign.budget.toLocaleString()}</TableCell>
                <TableCell className="text-right">{campaign.impressions.toLocaleString()}</TableCell>
                <TableCell className="text-right">{campaign.clicks.toLocaleString()}</TableCell>
                <TableCell className="text-right">{campaign.ctr}%</TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-8">
                {searchTerm || platformFilter ? 
                  "No campaigns found matching your filters" : 
                  "No campaigns found. Import campaigns or create a new one."}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};
