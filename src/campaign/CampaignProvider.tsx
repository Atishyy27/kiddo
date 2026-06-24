import React, { useState, useEffect } from 'react';
import { CampaignContext } from './CampaignContext';
import { Campaign } from './campaigns';

interface CampaignProviderProps {
  initialCampaign?: Campaign;
  children: React.ReactNode;
}

export const CampaignProvider: React.FC<CampaignProviderProps> = ({ initialCampaign, children }) => {
  const [currentCampaign, setCampaign] = useState<Campaign | null>(initialCampaign || null);

  useEffect(() => {
    setCampaign(initialCampaign || null);
  }, [initialCampaign]);

  return (
    <CampaignContext.Provider value={{ currentCampaign, setCampaign }}>
      {children}
    </CampaignContext.Provider>
  );
};
