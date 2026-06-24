import { createContext, useContext } from 'react';
import { Campaign } from './campaigns';

export interface CampaignContextValue {
  currentCampaign: Campaign | null;
  setCampaign: (campaign: Campaign | null) => void;
}

export const CampaignContext = createContext<CampaignContextValue>({
  currentCampaign: null,
  setCampaign: () => {},
});

export const useCampaign = () => useContext(CampaignContext);
