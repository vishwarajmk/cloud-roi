import { calculateCloudRoi } from './src/utils/roi.js';

console.log("Running ROI Logic Verification...");

const testCases = [
  {
    name: "Scenario 1: High ROI (Enterprise)",
    input: { 
      infraCost: 1000, 
      managementFee: 100, 
      moneySaved: 2000, 
      extraRevenue: 5000, 
      businessPriority: 'risk', 
      riskLevel: 'high' 
    },
    // Cost: 1100, Benefits: 7000, Net: 5900, ROI: ~536%
    checks: (res) => res.metrics.roiPercentage > 30 && res.recommendation.tier === 'Enterprise'
  },
  {
    name: "Scenario 2: Moderate ROI (Pro)",
    input: { 
      infraCost: 100, 
      managementFee: 0, 
      moneySaved: 110, 
      extraRevenue: 10, 
      businessPriority: 'revenue', 
      riskLevel: 'low' 
    },
    // Cost: 100, Benefits: 120, Net: 20, ROI: 20%
    checks: (res) => res.metrics.roiPercentage === 20 && res.recommendation.tier === 'Pro'
  },
  {
    name: "Scenario 3: Low ROI (Basic)",
    input: { 
      infraCost: 1000, 
      managementFee: 0, 
      moneySaved: 1000, 
      extraRevenue: 10, 
      businessPriority: 'cost', 
      riskLevel: 'low' 
    },
    // Cost: 1000, Benefits: 1010, Net: 10, ROI: 1%
    checks: (res) => res.metrics.roiPercentage === 1 && res.recommendation.tier === 'Basic'
  },
   {
    name: "Scenario 4: Negative ROI (Bad)",
    input: { 
      infraCost: 1000, 
      managementFee: 0, 
      moneySaved: 500, 
      extraRevenue: 0, 
      businessPriority: 'cost', 
      riskLevel: 'low' 
    },
    // Cost: 1000, Benefits: 500, Net: -500, ROI: -50%
    checks: (res) => res.metrics.roiPercentage === -50 && res.interpretation.startsWith('Bad')
  }
];

let passed = 0;
testCases.forEach(test => {
  const result = calculateCloudRoi(test.input);
  try {
    if (test.checks(result)) {
      console.log(`[PASS] ${test.name}`);
      passed++;
    } else {
      console.error(`[FAIL] ${test.name}`);
      console.log("Result:", JSON.stringify(result, null, 2));
    }
  } catch (e) {
    console.error(`[ERROR] ${test.name}:`, e);
  }
});

console.log(`\nVerification Complete: ${passed}/${testCases.length} passed.`);
if (passed === testCases.length) {
    process.exit(0);
} else {
    process.exit(1);
}
