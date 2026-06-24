import { createContext, useContext } from 'react';
import { CampaignType } from './campaigns';

export interface CampaignContextValue {
  currentCampaign: CampaignType;
  setCampaign: (campaign: CampaignType) => void;
}

export const CampaignContext = createContext<CampaignContextValue>({
  currentCampaign: 'default',
  setCampaign: () => {},
});

export const useCampaign = () => useContext(CampaignContext);
