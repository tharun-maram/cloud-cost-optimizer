// This simulates the JSON response from AWS Cost Explorer & Trusted Advisor
export const fetchCloudData = async () => {
  // In Step 2 (Choice A), this will be replaced by a real fetch() call
  return {
    summary: {
      totalSpend: 14250.45,
      potentialSavings: 3840.12,
      efficiencyScore: 71,
      carbonSaved: 1.4,
    },
    // Required for Plan Step 4.3: Cost Attribution
    attribution: [
      { team: 'Engineering', spend: 8200, color: '#3b82f6' },
      { team: 'Marketing', spend: 3100, color: '#10b981' },
      { team: 'QA/Testing', spend: 2950, color: '#f59e0b' },
    ],
    // Required for Plan Step 4.2: FinOps Recommendations
    recommendations: [
      { id: 1, resource: "i-09f123abc", type: "EC2", issue: "Underutilized", action: "Right-size to t3.medium", saving: 1200, risk: "Medium" },
      { id: 2, resource: "vol-0a1b2c3d", type: "EBS", issue: "Unattached Volume", action: "Terminate", saving: 45, risk: "Low" },
      { id: 3, resource: "db-master-01", type: "RDS", issue: "Idle Database", action: "Snapshot & Delete", saving: 850, risk: "High" },
    ]
  };
};