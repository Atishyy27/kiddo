export type CampaignType = 'back_to_school' | 'summer_playhouse' | 'mystery_gift_carnival' | 'default';

export interface Campaign {
  id: CampaignType;
  name: string;
}
