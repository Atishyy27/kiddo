export type CampaignType = 'back_to_school' | 'summer_playhouse' | 'mystery_gift_carnival' | 'default';

export interface Campaign {
  id: CampaignType;
  name: string;
  active: boolean;
}

export const CAMPAIGNS: Record<CampaignType, Campaign> = {
  default: { id: 'default', name: 'Default Store', active: true },
  back_to_school: { id: 'back_to_school', name: 'Back to School', active: true },
  summer_playhouse: { id: 'summer_playhouse', name: 'Summer Playhouse', active: true },
  mystery_gift_carnival: { id: 'mystery_gift_carnival', name: 'Mystery Gift Carnival', active: true },
};
