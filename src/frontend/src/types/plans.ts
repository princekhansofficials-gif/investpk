export type RiskLevel = "Low" | "Medium" | "High";

export interface InvestmentPlan {
  id: number;
  level: number;
  name: string;
  minDeposit: number;
  minDepositLabel: string;
  dailyROI: string;
  lockInHours: number;
  risk: RiskLevel;
  tag?: string;
  highlight?: boolean;
  features: string[];
}
