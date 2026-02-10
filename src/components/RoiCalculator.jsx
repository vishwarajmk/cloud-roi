import React, { useState, useEffect } from 'react';
import { calculateCloudRoi } from '../utils/roi';
import './RoiCalculator.css'; // We'll create this specific CSS file

const RoiCalculator = () => {
    // State for all inputs
    const [formData, setFormData] = useState({
        infraCost: 0,
        managementFee: 0,
        moneySaved: 0,
        extraRevenue: 0,
        businessPriority: 'cost', // Default per requirements
        riskLevel: 'low'      // Default per requirements
    });

    // State for results
    const [results, setResults] = useState(null);

    // Auto-calculate logic on change
    useEffect(() => {
        const calculated = calculateCloudRoi(formData);
        setResults(calculated);
    }, [formData]);

    const handleInputChange = (e) => {
        const { name, value, type } = e.target;
        // Parse numbers for calculation, keep strings for others
        const parsedValue = type === 'number' ? parseFloat(value) || 0 : value;

        setFormData(prev => ({
            ...prev,
            [name]: parsedValue
        }));
    };

    return (
        <div className="roi-calculator-container">
            <header className="roi-header">
                <h1>Cloud ROI Estimator</h1>
                <p>Calculate value, ROI, and get tier recommendations instantly.</p>
            </header>

            <div className="roi-grid">
                {/* Input Section */}
                <div className="roi-card input-section">
                    <h2>Project Metrics</h2>

                    <div className="input-group">
                        <label htmlFor="infraCost">Monthly Cloud Infra Cost ($)</label>
                        <input
                            type="number"
                            id="infraCost"
                            name="infraCost"
                            value={formData.infraCost || ''}
                            onChange={handleInputChange}
                            placeholder="e.g. 500"
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="managementFee">Monthly Management Fee ($)</label>
                        <input
                            type="number"
                            id="managementFee"
                            name="managementFee"
                            value={formData.managementFee || ''}
                            onChange={handleInputChange}
                            placeholder="e.g. 100"
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="moneySaved">Monthly Money Saved ($)</label>
                        <input
                            type="number"
                            id="moneySaved"
                            name="moneySaved"
                            value={formData.moneySaved || ''}
                            onChange={handleInputChange}
                            placeholder="e.g. 200 (Labor, Licensing)"
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="extraRevenue">Monthly Extra Revenue ($)</label>
                        <input
                            type="number"
                            id="extraRevenue"
                            name="extraRevenue"
                            value={formData.extraRevenue || ''}
                            onChange={handleInputChange}
                            placeholder="e.g. 1000 (Uptime sales)"
                        />
                    </div>

                    <h3>Strategic Context</h3>

                    <div className="input-group">
                        <label htmlFor="businessPriority">Primary Business Priority</label>
                        <select
                            id="businessPriority"
                            name="businessPriority"
                            value={formData.businessPriority}
                            onChange={handleInputChange}
                        >
                            <option value="cost">Cost Optimization</option>
                            <option value="revenue">Revenue Growth</option>
                            <option value="risk">Risk Mitigation</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label htmlFor="riskLevel">Risk Tolerance / Complexity</label>
                        <select
                            id="riskLevel"
                            name="riskLevel"
                            value={formData.riskLevel}
                            onChange={handleInputChange}
                        >
                            <option value="low">Low (Standard Workloads)</option>
                            <option value="medium">Medium (Business Critical)</option>
                            <option value="high">High (Mission Critical)</option>
                        </select>
                    </div>
                </div>

                {/* Results Section */}
                <div className="roi-card results-section">
                    <h2>Analysis & Recommendation</h2>

                    {results && (
                        <>
                            <div className="results-summary">
                                <div className="result-item">
                                    <span className="result-label">Total Monthly Cost</span>
                                    <span className="result-value cost">${results.metrics.totalCost.toLocaleString()}</span>
                                </div>
                                <div className="result-item">
                                    <span className="result-label">Total Monthly Benefits</span>
                                    <span className="result-value benefit">${results.metrics.totalBenefits.toLocaleString()}</span>
                                </div>
                                <div className="result-item highlight">
                                    <span className="result-label">Net Monthly Gain</span>
                                    <span className={`result-value ${results.metrics.netGain >= 0 ? 'positive' : 'negative'}`}>
                                        ${results.metrics.netGain.toLocaleString()}
                                    </span>
                                </div>
                                <div className="result-item highlight">
                                    <span className="result-label">ROI Percentage</span>
                                    <span className={`result-value ${results.metrics.roiPercentage >= 0 ? 'positive' : 'negative'}`}>
                                        {results.metrics.roiPercentage}%
                                    </span>
                                </div>
                            </div>

                            <div className="interpretation-box">
                                <h3>Verdict</h3>
                                <p className="interpretation-text">{results.interpretation}</p>
                            </div>

                            <div className={`recommendation-box tier-${results.recommendation.tier.toLowerCase()}`}>
                                <h3>Recommended Tier</h3>
                                <div className="tier-badge">{results.recommendation.tier}</div>
                                <p className="tier-reason">{results.recommendation.reason}</p>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RoiCalculator;
