// ai_marketing_automation/frontend/src/types/index.d.ts

export type SocialAccount = {
  id: number;
  provider: string;
  account_id: string;
  display_name?: string | null;
};
