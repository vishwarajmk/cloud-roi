/**
 * Calculates Cloud ROI based on costs, benefits, and business context.
 *
 * @param {Object} inputs
 * @param {number} inputs.infraCost - Cloud infrastructure cost per month
 * @param {number} inputs.managementFee - Management fee per month
 * @param {number} inputs.moneySaved - Money saved per month (e.g., less hardware, ops)
 * @param {number} inputs.extraRevenue - Extra revenue per month (e.g., uptime, sales)
 * @param {string} inputs.businessPriority - "cost", "revenue", or "risk"
 * @param {string} inputs.riskLevel - "low", "medium", "high"
 * @returns {Object} Result object containing calculated metrics and recommendations
 */
export function calculateCloudRoi({
  infraCost = 0,
  managementFee = 0,
  moneySaved = 0,
  extraRevenue = 0,
  businessPriority = 'cost',
  riskLevel = 'low'
}) {
  // Parsing inputs to ensure they are numbers
  const costInfra = Number(infraCost) || 0;
  const costMgmt = Number(managementFee) || 0;
  const benefitSaved = Number(moneySaved) || 0;
  const benefitRevenue = Number(extraRevenue) || 0;

  // 1. Calculations
  const totalCost = costInfra + costMgmt;
  const totalBenefits = benefitSaved + benefitRevenue;
  const netGain = totalBenefits - totalCost;
  
  // Avoid division by zero
  let roiPercentage = 0;
  if (totalCost > 0) {
    roiPercentage = ((totalBenefits - totalCost) / totalCost) * 100;
  }

  // 2. Interpretation Rules
  let interpretation = '';
  // "Around 0" defined as -5% to +5%
  if (roiPercentage >= -5 && roiPercentage <= 5) {
    interpretation = 'Break-even: mostly non-money reasons (speed, security, compliance).';
  } else if (roiPercentage > 5) {
    interpretation = 'Good: project returns more than it costs.';
  } else {
    interpretation = 'Bad: costs more than it brings; adjust price/scope or say no.';
  }

  // 3. Tier Recommendation Logic
  let recommendedTier = '';
  let recommendationReason = '';

  const isHighRoi = roiPercentage >= 30;
  const isModerateRoi = roiPercentage >= 5 && roiPercentage < 30;
  const isLowRoi = roiPercentage < 5;

  if (isHighRoi && riskLevel === 'high') {
    recommendedTier = 'Enterprise';
    recommendationReason = 'High returns justify comprehensive coverage for high-risk scenarios.';
  } else if (isModerateRoi && businessPriority === 'revenue') {
    recommendedTier = 'Pro';
    recommendationReason = 'Balanced growth with focus on revenue generation.';
  } else if (isLowRoi && businessPriority === 'cost') {
    recommendedTier = 'Basic';
    recommendationReason = 'Focus on core essentials to keep costs in check.';
  } else {
    // Default fallback
    recommendedTier = 'Pro';
    recommendationReason = 'Standard recommendation. Please review specific requirements.';
  }

  return {
    metrics: {
      infraCost: costInfra,
      managementFee: costMgmt,
      totalCost,
      moneySaved: benefitSaved,
      extraRevenue: benefitRevenue,
      totalBenefits,
      netGain,
      roiPercentage: parseFloat(roiPercentage.toFixed(1)) // Keep 1 decimal place
    },
    interpretation,
    recommendation: {
      tier: recommendedTier,
      reason: recommendationReason
    }
  };
}
