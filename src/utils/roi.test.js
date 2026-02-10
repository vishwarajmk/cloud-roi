import { describe, it, expect } from 'vitest'; // Hypothetical import, works with Jest too usually 
import { calculateCloudRoi } from './roi';

describe('calculateCloudRoi', () => {
  it('should calculate positive ROI correctly', () => {
    const inputs = {
      infraCost: 100,
      managementFee: 0,
      moneySaved: 150,
      extraRevenue: 0
    };
    const result = calculateCloudRoi(inputs);
    expect(result.metrics.roiPercentage).toBe(50);
    expect(result.interpretation).toContain('Good');
  });

  it('should handle break-even scenarios', () => {
    const inputs = {
      infraCost: 100,
      managementFee: 0,
      moneySaved: 100,
      extraRevenue: 0
    };
    const result = calculateCloudRoi(inputs);
    expect(result.metrics.roiPercentage).toBe(0);
    expect(result.interpretation).toContain('Break-even');
  });

  it('should recommend Enterprise for high risk and high ROI', () => {
    const inputs = {
      infraCost: 100,
      managementFee: 0,
      moneySaved: 200,
      extraRevenue: 0,
      businessPriority: 'risk',
      riskLevel: 'high'
    };
    const result = calculateCloudRoi(inputs);
    expect(result.recommendation.tier).toBe('Enterprise');
  });
});
