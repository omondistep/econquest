// ============================================
// ECONQUEST - ECONOMIC CALCULATORS
// ============================================

const EconomicCalculators = {
  // GDP Calculator
  gdp: {
    name: 'GDP Calculator',
    description: 'Calculate GDP using expenditure approach',
    
    render(container) {
      container.innerHTML = `
        <div style="padding: 2rem;">
          <h2>GDP Calculator</h2>
          <p style="color: var(--text-secondary); margin-bottom: 2rem;">
            Calculate Gross Domestic Product using the expenditure approach: 
            <strong>GDP = C + I + G + (X - M)</strong>
          </p>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <div style="space-y: 1rem;">
              <div style="margin-bottom: 1rem; padding: 1rem; background: rgba(99, 102, 241, 0.1); 
                          border-radius: var(--radius-md); border-left: 4px solid var(--primary);">
                <label style="display: block; font-weight: 600; margin-bottom: 0.5rem;">
                  🛒 Consumption (C)
                </label>
                <input type="number" id="consumption" value="5000" 
                       style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); 
                              border: 1px solid var(--border); border-radius: var(--radius-md);
                              color: var(--text-primary);"
                       oninput="EconomicCalculators.gdp.calculate()">
                <small style="color: var(--text-muted);">Household spending</small>
              </div>
              
              <div style="margin-bottom: 1rem; padding: 1rem; background: rgba(16, 185, 129, 0.1); 
                          border-radius: var(--radius-md); border-left: 4px solid var(--secondary);">
                <label style="display: block; font-weight: 600; margin-bottom: 0.5rem;">
                  🏭 Investment (I)
                </label>
                <input type="number" id="investment" value="1500" 
                       style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); 
                              border: 1px solid var(--border); border-radius: var(--radius-md);
                              color: var(--text-primary);"
                       oninput="EconomicCalculators.gdp.calculate()">
                <small style="color: var(--text-muted);">Business investment</small>
              </div>
              
              <div style="margin-bottom: 1rem; padding: 1rem; background: rgba(245, 158, 11, 0.1); 
                          border-radius: var(--radius-md); border-left: 4px solid var(--accent);">
                <label style="display: block; font-weight: 600; margin-bottom: 0.5rem;">
                  🏛️ Government Spending (G)
                </label>
                <input type="number" id="govSpending" value="2000" 
                       style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); 
                              border: 1px solid var(--border); border-radius: var(--radius-md);
                              color: var(--text-primary);"
                       oninput="EconomicCalculators.gdp.calculate()">
                <small style="color: var(--text-muted);">Public expenditure</small>
              </div>
              
              <div style="margin-bottom: 1rem; padding: 1rem; background: rgba(139, 92, 246, 0.1); 
                          border-radius: var(--radius-md); border-left: 4px solid #8b5cf6;">
                <label style="display: block; font-weight: 600; margin-bottom: 0.5rem;">
                  📦 Exports (X)
                </label>
                <input type="number" id="exports" value="1000" 
                       style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); 
                              border: 1px solid var(--border); border-radius: var(--radius-md);
                              color: var(--text-primary);"
                       oninput="EconomicCalculators.gdp.calculate()">
              </div>
              
              <div style="margin-bottom: 1rem; padding: 1rem; background: rgba(239, 68, 68, 0.1); 
                          border-radius: var(--radius-md); border-left: 4px solid var(--danger);">
                <label style="display: block; font-weight: 600; margin-bottom: 0.5rem;">
                  📥 Imports (M)
                </label>
                <input type="number" id="imports" value="1200" 
                       style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); 
                              border: 1px solid var(--border); border-radius: var(--radius-md);
                              color: var(--text-primary);"
                       oninput="EconomicCalculators.gdp.calculate()">
              </div>
            </div>
            
            <div>
              <div style="background: var(--bg-card); border: 2px solid var(--primary); 
                          border-radius: var(--radius-lg); padding: 2rem; text-align: center;">
                <div style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 0.5rem;">
                  TOTAL GDP
                </div>
                <div style="font-size: 3rem; font-weight: 700; color: var(--primary-light);" id="gdpResult">
                  KSh 8,300
                </div>
                <div style="font-size: 0.875rem; color: var(--text-secondary); margin-top: 0.5rem;" id="gdpPerCapita">
                  Per Capita: KSh 1,660 (5M people)
                </div>
              </div>
              
              <div style="margin-top: 2rem; background: var(--bg-tertiary); border-radius: var(--radius-lg); padding: 1rem;">
                <canvas id="gdpChart" width="350" height="250"></canvas>
              </div>
              
              <div style="margin-top: 1rem; padding: 1rem; background: rgba(99, 102, 241, 0.1); 
                          border-radius: var(--radius-md); font-size: 0.875rem;">
                <strong>Formula:</strong> GDP = C + I + G + (X - M)
              </div>
            </div>
          </div>
        </div>
      `;
      
      setTimeout(() => {
        this.initChart();
        this.calculate();
      }, 100);
    },
    
    initChart() {
      const ctx = document.getElementById('gdpChart')?.getContext('2d');
      if (!ctx) return;
      
      this.chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Consumption', 'Investment', 'Government', 'Net Exports'],
          datasets: [{
            data: [5000, 1500, 2000, -200],
            backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#8b5cf6'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: '#f8fafc', font: { size: 11 } }
            }
          }
        }
      });
    },
    
    calculate() {
      const c = parseFloat(document.getElementById('consumption')?.value || 0);
      const i = parseFloat(document.getElementById('investment')?.value || 0);
      const g = parseFloat(document.getElementById('govSpending')?.value || 0);
      const x = parseFloat(document.getElementById('exports')?.value || 0);
      const m = parseFloat(document.getElementById('imports')?.value || 0);
      
      const gdp = c + i + g + (x - m);
      const population = 5000000; // 5M people
      const perCapita = gdp * 1000000 / population;
      
      document.getElementById('gdpResult').textContent = 'KSh ' + gdp.toLocaleString() + 'M';
      document.getElementById('gdpPerCapita').textContent = `Per Capita: KSh ${perCapita.toLocaleString(undefined, {maximumFractionDigits: 0})}`;
      
      if (this.chart) {
        this.chart.data.datasets[0].data = [c, i, g, x - m];
        this.chart.update();
      }
    }
  },

  // Elasticity Calculator
  elasticity: {
    name: 'Price Elasticity Calculator',
    description: 'Calculate price elasticity of demand',
    
    render(container) {
      container.innerHTML = `
        <div style="padding: 2rem;">
          <h2>Price Elasticity of Demand</h2>
          <p style="color: var(--text-secondary); margin-bottom: 2rem;">
            Calculate how responsive quantity demanded is to price changes.
          </p>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <div>
              <h3 style="margin-bottom: 1rem;">Initial Values</h3>
              <div style="margin-bottom: 1rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  Initial Price (KSh)
                </label>
                <input type="number" id="initialPrice" value="100" 
                       style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); 
                              border: 1px solid var(--border); border-radius: var(--radius-md);
                              color: var(--text-primary);"
                       oninput="EconomicCalculators.elasticity.calculate()">
              </div>
              <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  Initial Quantity
                </label>
                <input type="number" id="initialQty" value="1000" 
                       style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); 
                              border: 1px solid var(--border); border-radius: var(--radius-md);
                              color: var(--text-primary);"
                       oninput="EconomicCalculators.elasticity.calculate()">
              </div>
              
              <h3 style="margin-bottom: 1rem;">New Values</h3>
              <div style="margin-bottom: 1rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  New Price (KSh)
                </label>
                <input type="number" id="newPrice" value="120" 
                       style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); 
                              border: 1px solid var(--border); border-radius: var(--radius-md);
                              color: var(--text-primary);"
                       oninput="EconomicCalculators.elasticity.calculate()">
              </div>
              <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  New Quantity
                </label>
                <input type="number" id="newQty" value="800" 
                       style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); 
                              border: 1px solid var(--border); border-radius: var(--radius-md);
                              color: var(--text-primary);"
                       oninput="EconomicCalculators.elasticity.calculate()">
              </div>
            </div>
            
            <div>
              <div style="background: var(--bg-card); border-radius: var(--radius-lg); padding: 2rem; text-align: center;">
                <div style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 0.5rem;">
                  ELASTICITY (Ed)
                </div>
                <div style="font-size: 4rem; font-weight: 700; color: var(--primary-light);" id="elasticityResult">
                  1.00
                </div>
                <div style="margin-top: 1rem; padding: 0.5rem 1rem; background: var(--bg-tertiary); 
                            border-radius: var(--radius-full); display: inline-block;" id="elasticityType">
                  Unit Elastic
                </div>
              </div>
              
              <div style="margin-top: 1.5rem; padding: 1rem; background: var(--bg-tertiary); 
                          border-radius: var(--radius-md);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                  <span>% Change in Quantity:</span>
                  <strong id="pctQty">-20%</strong>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span>% Change in Price:</span>
                  <strong id="pctPrice">+20%</strong>
                </div>
              </div>
              
              <div style="margin-top: 1rem; padding: 1rem; background: rgba(99, 102, 241, 0.1); 
                          border-radius: var(--radius-md); font-size: 0.875rem;">
                <strong>Formula:</strong> Ed = (%ΔQd) / (%ΔP)
              </div>
              
              <div style="margin-top: 1rem; font-size: 0.75rem; color: var(--text-muted);">
                <strong>Interpretation:</strong><br>
                Ed &gt; 1: Elastic (responsive)<br>
                Ed = 1: Unit elastic<br>
                Ed &lt; 1: Inelastic (unresponsive)
              </div>
            </div>
          </div>
        </div>
      `;
      
      setTimeout(() => this.calculate(), 100);
    },
    
    calculate() {
      const p1 = parseFloat(document.getElementById('initialPrice')?.value || 100);
      const q1 = parseFloat(document.getElementById('initialQty')?.value || 1000);
      const p2 = parseFloat(document.getElementById('newPrice')?.value || 120);
      const q2 = parseFloat(document.getElementById('newQty')?.value || 800);
      
      const pctChangeQ = ((q2 - q1) / q1) * 100;
      const pctChangeP = ((p2 - p1) / p1) * 100;
      const elasticity = Math.abs(pctChangeQ / pctChangeP);
      
      document.getElementById('elasticityResult').textContent = elasticity.toFixed(2);
      document.getElementById('pctQty').textContent = (pctChangeQ > 0 ? '+' : '') + pctChangeQ.toFixed(1) + '%';
      document.getElementById('pctPrice').textContent = (pctChangeP > 0 ? '+' : '') + pctChangeP.toFixed(1) + '%';
      
      let type = 'Unit Elastic';
      let color = 'var(--primary)';
      
      if (elasticity > 1) {
        type = 'Elastic';
        color = 'var(--secondary)';
      } else if (elasticity < 1) {
        type = 'Inelastic';
        color = 'var(--accent)';
      }
      
      const typeEl = document.getElementById('elasticityType');
      if (typeEl) {
        typeEl.textContent = type;
        typeEl.style.color = color;
      }
    }
  },

  // Compound Interest Calculator
  compoundInterest: {
    name: 'Compound Interest Calculator',
    description: 'Calculate investment growth over time',
    
    render(container) {
      container.innerHTML = `
        <div style="padding: 2rem;">
          <h2>Compound Interest Calculator</h2>
          <p style="color: var(--text-secondary); margin-bottom: 2rem;">
            See how your money grows with compound interest over time.
          </p>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <div>
              <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  Principal Amount (KSh)
                </label>
                <input type="number" id="principal" value="100000" 
                       style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); 
                              border: 1px solid var(--border); border-radius: var(--radius-md);
                              color: var(--text-primary);"
                       oninput="EconomicCalculators.compoundInterest.calculate()">
              </div>
              
              <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  Annual Interest Rate (%)
                </label>
                <input type="range" id="interestRate" min="1" max="30" value="10" 
                       style="width: 100%;" oninput="EconomicCalculators.compoundInterest.calculate()">
                <div style="text-align: center; font-weight: 600; color: var(--primary-light);" id="rateDisplay">
                  10%
                </div>
              </div>
              
              <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  Time (Years)
                </label>
                <input type="range" id="years" min="1" max="40" value="10" 
                       style="width: 100%;" oninput="EconomicCalculators.compoundInterest.calculate()">
                <div style="text-align: center; font-weight: 600; color: var(--primary-light);" id="yearsDisplay">
                  10 years
                </div>
              </div>
              
              <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  Monthly Contribution (KSh)
                </label>
                <input type="number" id="monthlyContribution" value="5000" 
                       style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); 
                              border: 1px solid var(--border); border-radius: var(--radius-md);
                              color: var(--text-primary);"
                       oninput="EconomicCalculators.compoundInterest.calculate()">
              </div>
            </div>
            
            <div>
              <div style="background: var(--bg-card); border-radius: var(--radius-lg); padding: 2rem; text-align: center;">
                <div style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 0.5rem;">
                  FINAL AMOUNT
                </div>
                <div style="font-size: 2.5rem; font-weight: 700; color: var(--secondary);" id="finalAmount">
                  KSh 1,345,865
                </div>
                
                <div style="margin-top: 1.5rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                  <div>
                    <small style="color: var(--text-muted);">Total Invested</small>
                    <div style="font-weight: 600;" id="totalInvested">KSh 700,000</div>
                  </div>
                  <div>
                    <small style="color: var(--text-muted);">Interest Earned</small>
                    <div style="font-weight: 600; color: var(--secondary);" id="interestEarned">KSh 645,865</div>
                  </div>
                </div>
              </div>
              
              <div style="margin-top: 1.5rem; background: var(--bg-tertiary); border-radius: var(--radius-lg); padding: 1rem;">
                <canvas id="compoundChart" width="350" height="200"></canvas>
              </div>
            </div>
          </div>
        </div>
      `;
      
      setTimeout(() => {
        this.initChart();
        this.calculate();
      }, 100);
    },
    
    initChart() {
      const ctx = document.getElementById('compoundChart')?.getContext('2d');
      if (!ctx) return;
      
      this.chart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Year 0', 'Year 5', 'Year 10'],
          datasets: [
            {
              label: 'Principal',
              data: [100000, 400000, 700000],
              backgroundColor: '#6366f1'
            },
            {
              label: 'Interest',
              data: [0, 125000, 645865],
              backgroundColor: '#10b981'
            }
          ]
        },
        options: {
          responsive: true,
          scales: {
            x: {
              stacked: true,
              grid: { display: false },
              ticks: { color: '#94a3b8' }
            },
            y: {
              stacked: true,
              grid: { color: 'rgba(255,255,255,0.1)' },
              ticks: { color: '#94a3b8' }
            }
          },
          plugins: {
            legend: {
              labels: { color: '#f8fafc' }
            }
          }
        }
      });
    },
    
    calculate() {
      const principal = parseFloat(document.getElementById('principal')?.value || 0);
      const rate = parseFloat(document.getElementById('interestRate')?.value || 10);
      const years = parseInt(document.getElementById('years')?.value || 10);
      const monthlyContribution = parseFloat(document.getElementById('monthlyContribution')?.value || 0);
      
      document.getElementById('rateDisplay').textContent = rate + '%';
      document.getElementById('yearsDisplay').textContent = years + ' years';
      
      // Calculate compound interest with monthly contributions
      const monthlyRate = rate / 100 / 12;
      const months = years * 12;
      
      let finalAmount = principal * Math.pow(1 + monthlyRate, months);
      if (monthlyRate > 0) {
        finalAmount += monthlyContribution * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
      } else {
        finalAmount += monthlyContribution * months;
      }
      
      const totalInvested = principal + (monthlyContribution * months);
      const interestEarned = finalAmount - totalInvested;
      
      document.getElementById('finalAmount').textContent = 'KSh ' + finalAmount.toLocaleString(undefined, {maximumFractionDigits: 0});
      document.getElementById('totalInvested').textContent = 'KSh ' + totalInvested.toLocaleString(undefined, {maximumFractionDigits: 0});
      document.getElementById('interestEarned').textContent = 'KSh ' + interestEarned.toLocaleString(undefined, {maximumFractionDigits: 0});
      
      // Update chart
      if (this.chart) {
        const labels = ['Start', `Year ${Math.floor(years/2)}`, `Year ${years}`];
        const principalData = [
          principal,
          principal + monthlyContribution * months / 2,
          totalInvested
        ];
        const interestData = [
          0,
          (principal + monthlyContribution * months / 2) * (Math.pow(1 + rate/100, years/2) - 1),
          interestEarned
        ];
        
        this.chart.data.labels = labels;
        this.chart.data.datasets[0].data = principalData;
        this.chart.data.datasets[1].data = interestData;
        this.chart.update();
      }
    }
  }
};

// Make globally available for browser
if (typeof window !== 'undefined') {
  window.EconomicCalculators = EconomicCalculators;
}

// Export for use in Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = EconomicCalculators;
}
