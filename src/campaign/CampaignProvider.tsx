import React, { useState } from 'react';
import { CampaignContext } from './CampaignContext';
import { CampaignType } from './campaigns';

export const CampaignProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentCampaign, setCampaign] = useState<CampaignType>('default');

  return (
    <CampaignContext.Provider value={{ currentCampaign, setCampaign }}>
      {children}
    </CampaignContext.Provider>
  );
};
