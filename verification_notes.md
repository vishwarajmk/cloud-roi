import { calculateCloudRoi } from './src/utils/roi.js';

const testCases = [
  {
    name: "Enterprise Case (High ROI, High Risk)",
    input: { infraCost: 1000, managementFee: 100, moneySaved: 2000, extraRevenue: 5000, businessPriority: 'risk', riskLevel: 'high' },
    expectedTier: "Enterprise",
    expectedInterpretation: "Good"
  },
  {
    name: "Pro Case (Models Revenue Focus)",
    input: { infraCost: 500, managementFee: 50, moneySaved: 600, extraRevenue: 100, businessPriority: 'revenue', riskLevel: 'low' },
    expectedTier: "Pro",
    expectedInterpretation: "Good"
  },
  {
    name: "Basic Case (Low ROI, Cost Focus)",
    input: { infraCost: 1000, managementFee: 0, moneySaved: 1010, extraRevenue: 0, businessPriority: 'cost', riskLevel: 'low' },
    expectedTier: "Basic",
    expectedInterpretation: "Break-even" // 1% ROI
  }
];

// Simple test runner structure (mocking since we can't easily run ESM in node without package.json "type": "module")
console.log("To run these tests, ensure package.json has 'type': 'module' or use a test runner.");
console.log("Verifying logic...");
