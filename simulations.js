// ============================================
// ECONQUEST - INTERACTIVE SIMULATIONS
// ============================================

const Simulations = {
  // Market Equilibrium Simulator
  marketEquilibrium: {
    name: 'Market Equilibrium Simulator',
    description: 'Adjust supply and demand curves to see price changes',
    
    render(container) {
      container.innerHTML = `
        <div style="padding: 2rem;">
          <h2>Market Equilibrium Simulator</h2>
          <p style="color: var(--text-secondary); margin-bottom: 2rem;">
            Adjust the sliders to shift supply and demand curves. Watch how the equilibrium price and quantity change.
          </p>
          
          <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 2rem;">
            <div style="space-y: 1rem;">
              <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  Demand Level
                </label>
                <input type="range" id="demandSlider" min="-50" max="50" value="0" 
                       style="width: 100%;" oninput="Simulations.marketEquilibrium.update()">
                <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted);">
                  <span>Decrease</span>
                  <span>Normal</span>
                  <span>Increase</span>
                </div>
              </div>
              
              <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  Supply Level
                </label>
                <input type="range" id="supplySlider" min="-50" max="50" value="0" 
                       style="width: 100%;" oninput="Simulations.marketEquilibrium.update()">
                <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted);">
                  <span>Decrease</span>
                  <span>Normal</span>
                  <span>Increase</span>
                </div>
              </div>
              
              <div style="background: var(--bg-tertiary); padding: 1rem; border-radius: var(--radius-md);">
                <h4 style="margin-bottom: 0.5rem;">Current Equilibrium</h4>
                <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary-light);" id="equilibriumPrice">
                  KSh 50
                </div>
                <div style="font-size: 0.875rem; color: var(--text-muted);" id="equilibriumQty">
                  Quantity: 100 units
                </div>
              </div>
              
              <div style="margin-top: 1rem; font-size: 0.875rem; color: var(--text-secondary);" id="marketExplanation">
                Market is in equilibrium.
              </div>
            </div>
            
            <div style="background: var(--bg-card); border-radius: var(--radius-lg); padding: 1rem;">
              <canvas id="marketChart" width="500" height="400"></canvas>
            </div>
          </div>
        </div>
      `;
      
      setTimeout(() => this.initChart(), 100);
    },
    
    initChart() {
      const ctx = document.getElementById('marketChart')?.getContext('2d');
      if (!ctx) return;
      
      this.chart = new Chart(ctx, {
        type: 'line',
        data: {
          datasets: [
            {
              label: 'Demand',
              data: this.generateDemandCurve(0),
              borderColor: '#ef4444',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              tension: 0
            },
            {
              label: 'Supply',
              data: this.generateSupplyCurve(0),
              borderColor: '#10b981',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              tension: 0
            }
          ]
        },
        options: {
          responsive: true,
          scales: {
            x: {
              type: 'linear',
              position: 'bottom',
              title: { display: true, text: 'Quantity', color: '#94a3b8' },
              grid: { color: 'rgba(255,255,255,0.1)' },
              ticks: { color: '#94a3b8' }
            },
            y: {
              title: { display: true, text: 'Price (KSh)', color: '#94a3b8' },
              grid: { color: 'rgba(255,255,255,0.1)' },
              ticks: { color: '#94a3b8' },
              min: 0,
              max: 100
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
    
    generateDemandCurve(shift) {
      // Demand: P = 100 - 0.5*Q
      // Positive shift = demand increase (curve shifts RIGHT)
      const points = [];
      for (let q = 0; q <= 200; q += 10) {
        points.push({ x: q + shift, y: Math.max(0, 100 - 0.5 * q) });
      }
      return points;
    },
    
    generateSupplyCurve(shift) {
      // Supply: P = 0.5*Q
      // Positive shift = supply increase (curve shifts RIGHT/outward)
      // At each price, more quantity is supplied
      const points = [];
      for (let q = 0; q <= 200; q += 10) {
        points.push({ x: q + shift, y: Math.max(0, 0.5 * q) });
      }
      return points;
    },
    
    update() {
      const demandShift = parseInt(document.getElementById('demandSlider')?.value || 0);
      const supplyShift = parseInt(document.getElementById('supplySlider')?.value || 0);
      
      if (this.chart) {
        this.chart.data.datasets[0].data = this.generateDemandCurve(demandShift);
        this.chart.data.datasets[1].data = this.generateSupplyCurve(supplyShift);
        this.chart.update('none');
      }
      
      // Calculate equilibrium
      // Demand: P = 100 - 0.5*(Q - demandShift) => P = 100 - 0.5*Q + 0.5*demandShift
      // Supply: P = 0.5*(Q - supplyShift) => P = 0.5*Q - 0.5*supplyShift
      // At equilibrium: 100 - 0.5*Q + 0.5*demandShift = 0.5*Q - 0.5*supplyShift
      // 100 + 0.5*demandShift + 0.5*supplyShift = Q
      const eqQty = 100 + 0.5 * demandShift + 0.5 * supplyShift;
      const eqPrice = Math.max(0, 0.5 * eqQty - 0.5 * supplyShift);
      
      document.getElementById('equilibriumPrice').textContent = `KSh ${eqPrice.toFixed(0)}`;
      document.getElementById('equilibriumQty').textContent = `Quantity: ${eqQty} units`;
      
      // Generate explanation
      let explanation = 'Market is in equilibrium.';
      if (demandShift > 20) explanation = 'High demand is pushing prices up!';
      else if (demandShift < -20) explanation = 'Low demand is causing prices to fall.';
      else if (supplyShift > 20) explanation = 'High supply is creating surplus, lowering prices.';
      else if (supplyShift < -20) explanation = 'Supply shortage is driving prices up!';
      
      document.getElementById('marketExplanation').textContent = explanation;
    }
  },

  // Inflation Impact Calculator
  inflationImpact: {
    name: 'Inflation Impact Calculator',
    description: 'See how inflation erodes purchasing power over time',
    
    render(container) {
      container.innerHTML = `
        <div style="padding: 2rem;">
          <h2>Inflation Impact Calculator</h2>
          <p style="color: var(--text-secondary); margin-bottom: 2rem;">
            See how inflation affects your money's purchasing power over time.
          </p>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <div>
              <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  Starting Amount (KSh)
                </label>
                <input type="number" id="startAmount" value="10000" 
                       style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); 
                              border: 1px solid var(--border); border-radius: var(--radius-md);
                              color: var(--text-primary);"
                       oninput="Simulations.inflationImpact.calculate()">
              </div>
              
              <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  Annual Inflation Rate (%)
                </label>
                <input type="range" id="inflationRate" min="0" max="20" value="5" 
                       style="width: 100%;" oninput="Simulations.inflationImpact.calculate()">
                <div style="text-align: center; font-weight: 600; color: var(--primary-light);" id="rateDisplay">
                  5%
                </div>
              </div>
              
              <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">
                  Time Period (Years)
                </label>
                <input type="range" id="timePeriod" min="1" max="30" value="10" 
                       style="width: 100%;" oninput="Simulations.inflationImpact.calculate()">
                <div style="text-align: center; font-weight: 600; color: var(--primary-light);" id="periodDisplay">
                  10 years
                </div>
              </div>
              
              <div style="background: var(--bg-tertiary); padding: 1.5rem; border-radius: var(--radius-lg);">
                <div style="margin-bottom: 1rem;">
                  <small style="color: var(--text-muted);">Future Value</small>
                  <div style="font-size: 1.5rem; font-weight: 700;" id="futureValue">KSh 16,289</div>
                </div>
                <div style="margin-bottom: 1rem;">
                  <small style="color: var(--text-muted);">Real Value (Today's Money)</small>
                  <div style="font-size: 1.5rem; font-weight: 700; color: var(--danger);" id="realValue">KSh 6,139</div>
                </div>
                <div>
                  <small style="color: var(--text-muted);">Purchasing Power Lost</small>
                  <div style="font-size: 1.25rem; font-weight: 600; color: var(--accent);" id="powerLost">38.6%</div>
                </div>
              </div>
            </div>
            
            <div style="background: var(--bg-card); border-radius: var(--radius-lg); padding: 1rem;">
              <canvas id="inflationChart" width="400" height="300"></canvas>
            </div>
          </div>
          
          <div style="margin-top: 2rem; padding: 1.5rem; background: rgba(245, 158, 11, 0.1); 
                      border-left: 4px solid var(--accent); border-radius: var(--radius-md);">
            <h4 style="margin-bottom: 0.5rem;">💡 The Rule of 72</h4>
            <p style="color: var(--text-secondary); font-size: 0.875rem;">
              At <span id="ruleOf72Rate">5%</span> inflation, prices double every 
              <span id="ruleOf72Years" style="font-weight: 600; color: var(--accent);">14.4</span> years.
              To maintain purchasing power, your income needs to grow faster than inflation.
            </p>
          </div>
        </div>
      `;
      
      setTimeout(() => this.initChart(), 100);
      this.calculate();
    },
    
    initChart() {
      const ctx = document.getElementById('inflationChart')?.getContext('2d');
      if (!ctx) return;
      
      this.chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: [0, 5, 10, 15, 20, 25, 30],
          datasets: [
            {
              label: 'Nominal Value',
              data: [10000, 12763, 16289, 20718, 26399, 33642, 42872],
              borderColor: '#6366f1',
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              fill: true
            },
            {
              label: 'Real Value (Purchasing Power)',
              data: [10000, 10000, 10000, 10000, 10000, 10000, 10000],
              borderColor: '#ef4444',
              borderDash: [5, 5],
              fill: false
            }
          ]
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: 'rgba(255,255,255,0.1)' },
              ticks: { color: '#94a3b8' }
            },
            x: {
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
      const amount = parseFloat(document.getElementById('startAmount')?.value || 10000);
      const rate = parseFloat(document.getElementById('inflationRate')?.value || 5);
      const years = parseInt(document.getElementById('timePeriod')?.value || 10);
      
      document.getElementById('rateDisplay').textContent = rate + '%';
      document.getElementById('periodDisplay').textContent = years + ' years';
      
      // Economic logic:
      // - Cash holding: Nominal value stays the same
      // - Real value (purchasing power) decreases with inflation
      // - To maintain purchasing power, you need amount * (1 + inflation)^years
      
      const nominalValue = amount; // Cash doesn't grow
      const realValue = amount / Math.pow(1 + rate / 100, years); // Purchasing power declines
      const requiredToKeepUp = amount * Math.pow(1 + rate / 100, years); // What you need to buy same goods
      const powerLost = ((amount - realValue) / amount * 100);
      
      document.getElementById('futureValue').textContent = 'KSh ' + nominalValue.toLocaleString();
      document.getElementById('realValue').textContent = 'KSh ' + realValue.toLocaleString(undefined, {maximumFractionDigits: 0});
      document.getElementById('powerLost').textContent = powerLost.toFixed(1) + '%';
      
      // Update Rule of 72
      const doublingYears = rate > 0 ? (72 / rate).toFixed(1) : '∞';
      document.getElementById('ruleOf72Rate').textContent = rate + '%';
      document.getElementById('ruleOf72Years').textContent = doublingYears;
      
      // Update chart
      if (this.chart) {
        const labels = [];
        const nominalData = [];
        const realData = [];
        
        for (let i = 0; i <= years; i++) {
          labels.push(i);
          nominalData.push(amount); // Cash value stays flat
          realData.push(amount / Math.pow(1 + rate / 100, i)); // Purchasing power erodes
        }
        
        this.chart.data.labels = labels;
        this.chart.data.datasets[0].label = 'Cash Value (Nominal)';
        this.chart.data.datasets[0].data = nominalData;
        this.chart.data.datasets[1].label = 'Purchasing Power (Real)';
        this.chart.data.datasets[1].data = realData;
        this.chart.update();
      }
    }
  },

  // Government Budget Allocator
  budget_allocator: {
    name: 'Government Budget Allocator',
    description: 'Allocate limited funds across competing priorities',
    
    render(container) {
      container.innerHTML = `
        <div style="padding: 2rem;">
          <h2>Government Budget Allocator</h2>
          <p style="color: var(--text-secondary); margin-bottom: 2rem;">
            You have a budget of KSh 1 Trillion to allocate across key sectors. Balance competing priorities while maximizing public welfare.
          </p>
          
          <div style="background: var(--bg-tertiary); padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
              <span style="font-weight: 600;">Total Budget:</span>
              <span style="font-size: 1.5rem; font-weight: 700; color: var(--primary-light);">KSh 1,000,000,000,000</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-weight: 600;">Allocated:</span>
              <span style="font-size: 1.5rem; font-weight: 700;" id="allocatedAmount">KSh 0</span>
            </div>
            <div style="width: 100%; height: 10px; background: var(--bg-card); border-radius: var(--radius-full); margin-top: 1rem; overflow: hidden;">
              <div id="budgetBar" style="width: 0%; height: 100%; background: var(--primary); transition: width 0.3s;"></div>
            </div>
            <div id="budgetStatus" style="text-align: center; margin-top: 0.5rem; color: var(--success); font-weight: 500;">
              Budget remaining: KSh 1,000,000,000,000
            </div>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
            <div style="background: var(--bg-card); padding: 1.5rem; border-radius: var(--radius-lg);">
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <span style="font-size: 2rem;">🏥</span>
                <div>
                  <h4 style="margin: 0;">Healthcare</h4>
                  <small style="color: var(--text-muted);">Hospitals, clinics, public health</small>
                </div>
              </div>
              <input type="range" id="healthcare" min="0" max="300" value="0" 
                     style="width: 100%; margin-bottom: 0.5rem;"
                     oninput="Simulations.budget_allocator.update()">
              <div style="text-align: right; font-weight: 600; color: var(--primary-light);" id="healthcareVal">KSh 0B</div>
            </div>
            
            <div style="background: var(--bg-card); padding: 1.5rem; border-radius: var(--radius-lg);">
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <span style="font-size: 2rem;">📚</span>
                <div>
                  <h4 style="margin: 0;">Education</h4>
                  <small style="color: var(--text-muted);">Schools, universities, training</small>
                </div>
              </div>
              <input type="range" id="education" min="0" max="300" value="0" 
                     style="width: 100%; margin-bottom: 0.5rem;"
                     oninput="Simulations.budget_allocator.update()">
              <div style="text-align: right; font-weight: 600; color: var(--primary-light);" id="educationVal">KSh 0B</div>
            </div>
            
            <div style="background: var(--bg-card); padding: 1.5rem; border-radius: var(--radius-lg);">
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <span style="font-size: 2rem;">🛣️</span>
                <div>
                  <h4 style="margin: 0;">Infrastructure</h4>
                  <small style="color: var(--text-muted);">Roads, energy, water, transport</small>
                </div>
              </div>
              <input type="range" id="infrastructure" min="0" max="300" value="0" 
                     style="width: 100%; margin-bottom: 0.5rem;"
                     oninput="Simulations.budget_allocator.update()">
              <div style="text-align: right; font-weight: 600; color: var(--primary-light);" id="infrastructureVal">KSh 0B</div>
            </div>
            
            <div style="background: var(--bg-card); padding: 1.5rem; border-radius: var(--radius-lg);">
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <span style="font-size: 2rem;">🌾</span>
                <div>
                  <h4 style="margin: 0;">Agriculture</h4>
                  <small style="color: var(--text-muted);">Farming support, research, subsidies</small>
                </div>
              </div>
              <input type="range" id="agriculture" min="0" max="200" value="0" 
                     style="width: 100%; margin-bottom: 0.5rem;"
                     oninput="Simulations.budget_allocator.update()">
              <div style="text-align: right; font-weight: 600; color: var(--primary-light);" id="agricultureVal">KSh 0B</div>
            </div>
            
            <div style="background: var(--bg-card); padding: 1.5rem; border-radius: var(--radius-lg);">
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <span style="font-size: 2rem;">🛡️</span>
                <div>
                  <h4 style="margin: 0;">Defense & Security</h4>
                  <small style="color: var(--text-muted);">Military, police, emergency services</small>
                </div>
              </div>
              <input type="range" id="defense" min="0" max="200" value="0" 
                     style="width: 100%; margin-bottom: 0.5rem;"
                     oninput="Simulations.budget_allocator.update()">
              <div style="text-align: right; font-weight: 600; color: var(--primary-light);" id="defenseVal">KSh 0B</div>
            </div>
            
            <div style="background: var(--bg-card); padding: 1.5rem; border-radius: var(--radius-lg);">
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <span style="font-size: 2rem;">💼</span>
                <div>
                  <h4 style="margin: 0;">Social Programs</h4>
                  <small style="color: var(--text-muted);">Welfare, pensions, unemployment</small>
                </div>
              </div>
              <input type="range" id="social" min="0" max="200" value="0" 
                     style="width: 100%; margin-bottom: 0.5rem;"
                     oninput="Simulations.budget_allocator.update()">
              <div style="text-align: right; font-weight: 600; color: var(--primary-light);" id="socialVal">KSh 0B</div>
            </div>
          </div>
          
          <div id="budgetAnalysis" style="margin-top: 2rem; padding: 1.5rem; background: var(--bg-tertiary); border-radius: var(--radius-lg);">
            <h4 style="margin-bottom: 1rem;">Budget Analysis</h4>
            <p style="color: var(--text-secondary);">Start allocating your budget to see the impact analysis.</p>
          </div>
        </div>
      `;
    },
    
    update() {
      const healthcare = parseInt(document.getElementById('healthcare')?.value || 0);
      const education = parseInt(document.getElementById('education')?.value || 0);
      const infrastructure = parseInt(document.getElementById('infrastructure')?.value || 0);
      const agriculture = parseInt(document.getElementById('agriculture')?.value || 0);
      const defense = parseInt(document.getElementById('defense')?.value || 0);
      const social = parseInt(document.getElementById('social')?.value || 0);
      
      const total = healthcare + education + infrastructure + agriculture + defense + social;
      const totalBillions = total;
      const remaining = 1000 - total;
      
      // Update display values
      document.getElementById('healthcareVal').textContent = `KSh ${healthcare}B`;
      document.getElementById('educationVal').textContent = `KSh ${education}B`;
      document.getElementById('infrastructureVal').textContent = `KSh ${infrastructure}B`;
      document.getElementById('agricultureVal').textContent = `KSh ${agriculture}B`;
      document.getElementById('defenseVal').textContent = `KSh ${defense}B`;
      document.getElementById('socialVal').textContent = `KSh ${social}B`;
      
      // Update totals
      document.getElementById('allocatedAmount').textContent = `KSh ${totalBillions.toLocaleString()}B`;
      document.getElementById('budgetBar').style.width = `${Math.min(total / 10, 100)}%`;
      
      const statusEl = document.getElementById('budgetStatus');
      if (remaining < 0) {
        statusEl.textContent = `⚠️ Over budget by KSh ${Math.abs(remaining)}B!`;
        statusEl.style.color = 'var(--danger)';
      } else {
        statusEl.textContent = `Budget remaining: KSh ${remaining}B`;
        statusEl.style.color = remaining < 100 ? 'var(--accent)' : 'var(--success)';
      }
      
      // Update analysis
      const analysisEl = document.getElementById('budgetAnalysis');
      let analysis = '<h4 style="margin-bottom: 1rem;">Budget Analysis</h4><ul style="margin: 0; padding-left: 1.5rem;">';
      
      if (healthcare > 150) analysis += '<li>Strong healthcare investment will improve public health outcomes.</li>';
      else if (healthcare < 50) analysis += '<li style="color: var(--accent);">⚠️ Low healthcare spending may strain hospital capacity.</li>';
      
      if (education > 200) analysis += '<li>High education spending builds human capital for future growth.</li>';
      else if (education < 80) analysis += '<li style="color: var(--accent);">⚠️ Low education investment may limit economic development.</li>';
      
      if (infrastructure > 180) analysis += '<li>Major infrastructure investment will boost productivity and connectivity.</li>';
      
      if (agriculture > 100) analysis += '<li>Strong agricultural support protects food security and rural livelihoods.</li>';
      
      if (defense > 120) analysis += '<li>High defense spending enhances national security posture.</li>';
      else if (defense < 40) analysis += '<li style="color: var(--accent);">⚠️ Low defense spending may compromise security capabilities.</li>';
      
      if (total > 1000) analysis += '<li style="color: var(--danger);">🚫 Budget exceeded! Adjust allocations to balance the budget.</li>';
      else if (total === 1000) analysis += '<li style="color: var(--success);">✓ Budget fully allocated!</li>';
      
      analysis += '</ul>';
      analysisEl.innerHTML = analysis;
    }
  },

  // Exchange Rate Simulator
  exchange_simulator: {
    name: 'Exchange Rate Simulator',
    description: 'See how currency values affect trade',
    
    render(container) {
      container.innerHTML = `
        <div style="padding: 2rem;">
          <h2>Exchange Rate Simulator</h2>
          <p style="color: var(--text-secondary); margin-bottom: 2rem;">
            Explore how exchange rate changes affect import costs, export competitiveness, and the trade balance.
          </p>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <div>
              <div style="background: var(--bg-tertiary); padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 1rem;">Exchange Rate</h4>
                <div style="display: flex; align-items: center; justify-content: center; gap: 1rem; margin-bottom: 1rem;">
                  <span style="font-size: 1.5rem;">🇰🇪</span>
                  <span style="font-size: 1.25rem; font-weight: 600;">KSh</span>
                  <span style="color: var(--text-muted);">/</span>
                  <span style="font-size: 1.25rem; font-weight: 600;">USD $</span>
                  <span style="font-size: 1.5rem;">🇺🇸</span>
                </div>
                <input type="range" id="exchangeRate" min="50" max="200" value="100" 
                       style="width: 100%;" oninput="Simulations.exchange_simulator.update()">
                <div style="text-align: center; font-size: 1.5rem; font-weight: 700; color: var(--primary-light); margin-top: 0.5rem;" id="rateDisplay">
                  100 KSh/USD
                </div>
              </div>
              
              <div style="margin-bottom: 1.5rem;">
                <label style="font-weight: 600; display: block; margin-bottom: 0.5rem;">Scenario:</label>
                <select id="scenario" onchange="Simulations.exchange_simulator.update()" 
                        style="width: 100%; padding: 0.75rem; background: var(--bg-tertiary); border: 1px solid var(--border); border-radius: var(--radius-md); color: var(--text-primary);">
                  <option value="coffee">Kenyan Coffee Export</option>
                  <option value="oil">Oil Import</option>
                  <option value="electronics">Electronics Import</option>
                </select>
              </div>
              
              <div id="tradeImpact" style="background: var(--bg-card); padding: 1.5rem; border-radius: var(--radius-lg);">
                <!-- Dynamic content -->
              </div>
            </div>
            
            <div style="background: var(--bg-card); border-radius: var(--radius-lg); padding: 1rem;">
              <canvas id="exchangeChart" width="400" height="350"></canvas>
            </div>
          </div>
        </div>
      `;
      
      setTimeout(() => {
        this.initChart();
        this.update();
      }, 100);
    },
    
    initChart() {
      const ctx = document.getElementById('exchangeChart')?.getContext('2d');
      if (!ctx) return;
      
      this.chart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Export Price (USD)', 'Export Revenue (KSh)', 'Import Cost (KSh)', 'Import Cost (USD)'],
          datasets: [{
            label: 'Value',
            data: [10, 1000, 5000, 50],
            backgroundColor: ['#10b981', '#10b981', '#ef4444', '#ef4444'],
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: 'rgba(255,255,255,0.1)' },
              ticks: { color: '#94a3b8' }
            },
            x: {
              grid: { display: false },
              ticks: { color: '#94a3b8' }
            }
          },
          plugins: {
            legend: { display: false }
          }
        }
      });
    },
    
    update() {
      const rate = parseInt(document.getElementById('exchangeRate')?.value || 100);
      const scenario = document.getElementById('scenario')?.value || 'coffee';
      
      document.getElementById('rateDisplay').textContent = `${rate} KSh/USD`;
      
      // Scenario data
      const scenarios = {
        coffee: {
          name: 'Kenyan Coffee Export',
          worldPrice: 500, // USD per 50kg bag
          localCost: 40000, // KSh to produce
          direction: 'export'
        },
        oil: {
          name: 'Oil Import',
          worldPrice: 80, // USD per barrel
          localValue: 8000, // KSh equivalent value
          direction: 'import'
        },
        electronics: {
          name: 'Electronics Import',
          worldPrice: 500, // USD for a laptop
          localValue: 50000, // KSh equivalent value
          direction: 'import'
        }
      };
      
      const s = scenarios[scenario];
      const localPrice = s.worldPrice * rate;
      
      let impactHTML = `<h4 style="margin-bottom: 1rem;">${s.name}</h4>`;
      
      if (s.direction === 'export') {
        const revenueUSD = s.worldPrice;
        const revenueKSh = revenueUSD * rate;
        const profit = revenueKSh - s.localCost;
        
        impactHTML += `
          <div style="margin-bottom: 1rem;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span>World Market Price:</span>
              <span style="font-weight: 600;">$${revenueUSD}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span>Revenue in KSh:</span>
              <span style="font-weight: 600; color: var(--primary-light);">KSh ${revenueKSh.toLocaleString()}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span>Production Cost:</span>
              <span>KSh ${s.localCost.toLocaleString()}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding-top: 0.5rem; border-top: 1px solid var(--border);">
              <span>Profit:</span>
              <span style="font-weight: 700; color: ${profit > 0 ? 'var(--success)' : 'var(--danger)'}">KSh ${profit.toLocaleString()}</span>
            </div>
          </div>
        `;
        
        if (rate > 120) {
          impactHTML += `<p style="color: var(--success); font-size: 0.875rem;">✓ Shilling depreciation makes Kenyan exports more competitive!</p>`;
        } else if (rate < 80) {
          impactHTML += `<p style="color: var(--accent); font-size: 0.875rem;">⚠️ Shilling appreciation hurts export competitiveness.</p>`;
        }
      } else {
        const costUSD = s.worldPrice;
        const costKSh = costUSD * rate;
        
        impactHTML += `
          <div style="margin-bottom: 1rem;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span>World Market Price:</span>
              <span style="font-weight: 600;">$${costUSD}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span>Cost in KSh:</span>
              <span style="font-weight: 600; color: var(--danger);">KSh ${costKSh.toLocaleString()}</span>
            </div>
          </div>
        `;
        
        if (rate > 120) {
          impactHTML += `<p style="color: var(--danger); font-size: 0.875rem;">⚠️ Shilling depreciation makes imports more expensive!</p>`;
        } else if (rate < 80) {
          impactHTML += `<p style="color: var(--success); font-size: 0.875rem;">✓ Shilling appreciation makes imports cheaper.</p>`;
        }
      }
      
      document.getElementById('tradeImpact').innerHTML = impactHTML;
      
      // Update chart
      if (this.chart) {
        if (s.direction === 'export') {
          this.chart.data.labels = ['World Price (USD)', 'Revenue (KSh)', 'Production Cost (KSh)', 'Profit (KSh)'];
          this.chart.data.datasets[0].data = [s.worldPrice, s.worldPrice * rate, s.localCost, (s.worldPrice * rate) - s.localCost];
          this.chart.data.datasets[0].backgroundColor = ['#6366f1', '#10b981', '#ef4444', '#10b981'];
        } else {
          this.chart.data.labels = ['World Price (USD)', 'Cost (KSh)'];
          this.chart.data.datasets[0].data = [s.worldPrice, s.worldPrice * rate];
          this.chart.data.datasets[0].backgroundColor = ['#6366f1', '#ef4444'];
        }
        this.chart.update();
      }
    }
  },

  // Central Bank Governor Simulation - Game Mode
  central_bank_policy: {
    name: 'Central Bank Governor',
    description: 'Manage the economy as Central Bank Governor. Balance inflation, unemployment, and growth.',
    
    // Game state
    gameState: {
      quarter: 1,
      year: 2024,
      cbr: 10.0,
      inflation: 5.2,
      gdpGrowth: 4.8,
      unemployment: 8.5,
      publicTrust: 70,
      score: 0,
      history: [],
      events: [],
      gameOver: false,
      won: false
    },
    
    // Economic shocks that can occur
    shocks: [
      { name: 'Global Oil Price Spike', inflationImpact: 1.5, growthImpact: -0.8, unemploymentImpact: 0.5, description: 'Oil prices surge 30% due to geopolitical tensions.' },
      { name: 'Drought Affects Agriculture', inflationImpact: 0.8, growthImpact: -1.2, unemploymentImpact: 0.8, description: 'Poor rains reduce agricultural output significantly.' },
      { name: 'Currency Depreciation', inflationImpact: 1.0, growthImpact: 0.3, unemploymentImpact: 0.2, description: 'Shilling weakens against major currencies.' },
      { name: 'Foreign Investment Boom', inflationImpact: -0.3, growthImpact: 1.5, unemploymentImpact: -0.5, description: 'Major FDI inflows boost economic activity.' },
      { name: 'Banking Sector Crisis', inflationImpact: -0.5, growthImpact: -2.0, unemploymentImpact: 1.5, description: 'Financial instability reduces credit availability.' },
      { name: 'Tourism Recovery', inflationImpact: 0.2, growthImpact: 1.0, unemploymentImpact: -0.8, description: 'Post-pandemic tourism rebounds strongly.' }
    ],
    
    render(container) {
      this.showWelcomeScreen(container);
    },
    
    showWelcomeScreen(container) {
      container.innerHTML = `
        <div style="padding: 2rem; max-width: 900px; margin: 0 auto;">
          <div style="text-align: center; margin-bottom: 3rem;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">🏛️</div>
            <h1 style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--primary);">Central Bank Governor</h1>
            <p style="font-size: 1.25rem; color: var(--text-secondary); max-width: 600px; margin: 0 auto;">
              Manage the Economy as Central Bank Governor
            </p>
          </div>
          
          <div style="background: var(--bg-card); border-radius: var(--radius-lg); padding: 2rem; margin-bottom: 2rem; border-left: 4px solid var(--primary);">
            <h3 style="margin-bottom: 1rem;">Your Mission</h3>
            <p style="line-height: 1.7; margin-bottom: 1.5rem;">
              You have been appointed Governor of the Central Bank of Kenya. Your task is to maintain 
              economic stability by adjusting interest rates over 12 quarters (3 years).
            </p>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin: 1.5rem 0;">
              <div style="text-align: center; padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md);">
                <div style="font-size: 1.5rem; color: var(--danger);">📈</div>
                <div style="font-weight: 600;">Keep Inflation</div>
                <small>2% - 7%</small>
              </div>
              <div style="text-align: center; padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md);">
                <div style="font-size: 1.5rem; color: var(--success);">💼</div>
                <div style="font-weight: 600;">Lower Unemployment</div>
                <small>Below 7%</small>
              </div>
              <div style="text-align: center; padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md);">
                <div style="font-size: 1.5rem; color: var(--primary);">📊</div>
                <div style="font-weight: 600;">Maintain Growth</div>
                <small>Above 4%</small>
              </div>
            </div>
          </div>
          
          <div style="background: var(--bg-card); border-radius: var(--radius-lg); padding: 2rem; margin-bottom: 2rem;">
            <h3 style="margin-bottom: 1rem;">How to Play</h3>
            <ul style="line-height: 2; padding-left: 1.5rem;">
              <li>Adjust the <strong>Central Bank Rate (CBR)</strong> each quarter</li>
              <li>Higher rates reduce inflation but may slow growth and increase unemployment</li>
              <li>Lower rates stimulate growth but may cause inflation to rise</li>
              <li>Respond to economic shocks and maintain public trust</li>
              <li>Survive 12 quarters without economic collapse to win</li>
            </ul>
          </div>
          
          <div style="text-align: center;">
            <button onclick="Simulations.central_bank_policy.startGame()" 
                    style="padding: 1rem 3rem; font-size: 1.25rem; background: var(--primary); color: white; border: none; border-radius: var(--radius-md); cursor: pointer; font-weight: 600;">
              ▶ Start Game
            </button>
          </div>
        </div>
      `;
    },
    
    startGame() {
      // Reset game state
      this.gameState = {
        quarter: 1,
        year: 2024,
        cbr: 10.0,
        inflation: 5.2,
        gdpGrowth: 4.8,
        unemployment: 8.5,
        publicTrust: 70,
        score: 0,
        history: [{ quarter: 'Q1 2024', inflation: 5.2, gdpGrowth: 4.8, unemployment: 8.5, cbr: 10.0 }],
        events: [],
        gameOver: false,
        won: false
      };
      
      this.renderGameScreen();
    },
    
    renderGameScreen() {
      const state = this.gameState;
      const container = document.getElementById('simulationContainer');
      
      // Check for random shock (20% chance each quarter after Q1)
      let currentShock = null;
      if (state.quarter > 1 && Math.random() < 0.2 && !state.events.find(e => e.quarter === `Q${state.quarter} ${state.year}`)) {
        currentShock = this.shocks[Math.floor(Math.random() * this.shocks.length)];
        state.events.push({ quarter: `Q${state.quarter} ${state.year}`, ...currentShock });
      }
      
      // Apply shock effects if present
      let displayInflation = state.inflation;
      let displayGrowth = state.gdpGrowth;
      let displayUnemployment = state.unemployment;
      
      if (currentShock) {
        displayInflation += currentShock.inflationImpact;
        displayGrowth += currentShock.growthImpact;
        displayUnemployment += currentShock.unemploymentImpact;
      }
      
      // Calculate status colors
      const inflationStatus = displayInflation >= 2 && displayInflation <= 7 ? 'success' : (displayInflation > 10 || displayInflation < 0 ? 'danger' : 'accent');
      const growthStatus = displayGrowth >= 4 ? 'success' : (displayGrowth < 0 ? 'danger' : 'accent');
      const unemploymentStatus = displayUnemployment <= 7 ? 'success' : (displayUnemployment > 12 ? 'danger' : 'accent');
      
      container.innerHTML = `
        <div style="padding: 1.5rem;">
          <!-- Header -->
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
            <div>
              <h2 style="margin: 0;">🏛️ Central Bank Governor</h2>
              <p style="color: var(--text-muted); margin: 0.25rem 0 0 0;">Quarter ${state.quarter} of 12 • ${state.year}</p>
            </div>
            <div style="display: flex; gap: 1rem; align-items: center;">
              <div style="text-align: center; padding: 0.5rem 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md);">
                <small style="color: var(--text-muted);">Public Trust</small>
                <div style="font-size: 1.25rem; font-weight: 700; color: ${state.publicTrust >= 60 ? 'var(--success)' : state.publicTrust >= 40 ? 'var(--accent)' : 'var(--danger)'};">${state.publicTrust}%</div>
              </div>
              <div style="text-align: center; padding: 0.5rem 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md);">
                <small style="color: var(--text-muted);">Score</small>
                <div style="font-size: 1.25rem; font-weight: 700; color: var(--primary);">${state.score}</div>
              </div>
            </div>
          </div>
          
          ${currentShock ? `
          <!-- Economic Shock Alert -->
          <div style="background: rgba(245, 158, 11, 0.15); border: 2px solid var(--accent); border-radius: var(--radius-lg); padding: 1rem; margin-bottom: 1.5rem;">
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.5rem;">
              <span style="font-size: 1.5rem;">⚠️</span>
              <strong style="color: var(--accent);">Economic Shock: ${currentShock.name}</strong>
            </div>
            <p style="margin: 0; color: var(--text-secondary);">${currentShock.description}</p>
          </div>
          ` : ''}
          
          <!-- Main Dashboard -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
            <!-- Left: Controls -->
            <div>
              <!-- CBR Control -->
              <div style="background: var(--bg-card); padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 1rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                  <h4 style="margin: 0;">Central Bank Rate</h4>
                  <div style="font-size: 2rem; font-weight: 700; color: var(--primary);">${state.cbr.toFixed(1)}%</div>
                </div>
                <input type="range" id="cbrSlider" min="1" max="25" value="${state.cbr}" step="0.25"
                       style="width: 100%; margin-bottom: 0.5rem;"
                       oninput="Simulations.central_bank_policy.updateRateDisplay(this.value)">
                <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted);">
                  <span>1%</span>
                  <span>13%</span>
                  <span>25%</span>
                </div>
                <div style="margin-top: 1rem; text-align: center;">
                  <span id="rateChangeIndicator" style="font-size: 0.875rem; color: var(--text-muted);">No change</span>
                </div>
              </div>
              
              <!-- Policy Impact Preview -->
              <div style="background: var(--bg-card); padding: 1.5rem; border-radius: var(--radius-lg);">
                <h4 style="margin-bottom: 1rem;">Expected Impact</h4>
                <div id="impactPreview" style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.6;">
                  Adjust the rate to see projected effects
                </div>
              </div>
            </div>
            
            <!-- Right: Key Metrics -->
            <div style="display: grid; grid-template-rows: repeat(3, 1fr); gap: 1rem;">
              <div style="background: var(--bg-card); padding: 1.25rem; border-radius: var(--radius-lg); border-left: 4px solid var(--${inflationStatus}); display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <small style="color: var(--text-muted);">Inflation Rate</small>
                  <div style="font-size: 1.75rem; font-weight: 700; color: var(--${inflationStatus});">${displayInflation.toFixed(1)}%</div>
                  <small style="color: var(--text-muted);">Target: 2-7%</small>
                </div>
                <div style="font-size: 2rem;">📈</div>
              </div>
              
              <div style="background: var(--bg-card); padding: 1.25rem; border-radius: var(--radius-lg); border-left: 4px solid var(--${unemploymentStatus}); display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <small style="color: var(--text-muted);">Unemployment</small>
                  <div style="font-size: 1.75rem; font-weight: 700; color: var(--${unemploymentStatus});">${displayUnemployment.toFixed(1)}%</div>
                  <small style="color: var(--text-muted);">Target: &lt;7%</small>
                </div>
                <div style="font-size: 2rem;">💼</div>
              </div>
              
              <div style="background: var(--bg-card); padding: 1.25rem; border-radius: var(--radius-lg); border-left: 4px solid var(--${growthStatus}); display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <small style="color: var(--text-muted);">GDP Growth</small>
                  <div style="font-size: 1.75rem; font-weight: 700; color: var(--${growthStatus});">${displayGrowth.toFixed(1)}%</div>
                  <small style="color: var(--text-muted);">Target: &gt;4%</small>
                </div>
                <div style="font-size: 2rem;">📊</div>
              </div>
            </div>
          </div>
          
          <!-- Chart -->
          <div style="background: var(--bg-card); padding: 1rem; border-radius: var(--radius-lg); margin-bottom: 1.5rem;">
            <canvas id="economicChart" width="600" height="250"></canvas>
          </div>
          
          <!-- Action Button -->
          <div style="text-align: center;">
            <button onclick="Simulations.central_bank_policy.advanceQuarter()" 
                    style="padding: 1rem 3rem; font-size: 1.125rem; background: var(--primary); color: white; border: none; border-radius: var(--radius-md); cursor: pointer; font-weight: 600;">
              📅 Advance to Next Quarter
            </button>
          </div>
        </div>
      `;
      
      this.renderChart();
    },
    
    updateRateDisplay(value) {
      const newRate = parseFloat(value);
      const currentRate = this.gameState.cbr;
      const change = newRate - currentRate;
      
      const indicator = document.getElementById('rateChangeIndicator');
      const impactPreview = document.getElementById('impactPreview');
      
      if (indicator) {
        if (change > 0) {
          indicator.innerHTML = `<span style="color: var(--danger);">▲ +${change.toFixed(2)}% (Tightening)</span>`;
        } else if (change < 0) {
          indicator.innerHTML = `<span style="color: var(--success);">▼ ${change.toFixed(2)}% (Easing)</span>`;
        } else {
          indicator.innerHTML = `<span style="color: var(--text-muted);">• No change</span>`;
        }
      }
      
      if (impactPreview) {
        // Calculate expected impacts
        const inflationChange = (currentRate - newRate) * 0.4; // Higher rates reduce inflation
        const growthChange = (newRate - currentRate) * 0.3; // Higher rates reduce growth
        const unemploymentChange = (newRate - currentRate) * 0.2; // Higher rates increase unemployment
        
        impactPreview.innerHTML = `
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; text-align: center;">
            <div>
              <div style="color: ${inflationChange > 0 ? 'var(--success)' : inflationChange < 0 ? 'var(--danger)' : 'var(--text-muted)'};">${inflationChange > 0 ? '+' : ''}${inflationChange.toFixed(1)}%</div>
              <small>Inflation</small>
            </div>
            <div>
              <div style="color: ${growthChange > 0 ? 'var(--success)' : growthChange < 0 ? 'var(--danger)' : 'var(--text-muted)'};">${growthChange > 0 ? '+' : ''}${growthChange.toFixed(1)}%</div>
              <small>Growth</small>
            </div>
            <div>
              <div style="color: ${unemploymentChange < 0 ? 'var(--success)' : unemploymentChange > 0 ? 'var(--danger)' : 'var(--text-muted)'};">${unemploymentChange > 0 ? '+' : ''}${unemploymentChange.toFixed(1)}%</div>
              <small>Unemployment</small>
            </div>
          </div>
        `;
      }
    },
    
    advanceQuarter() {
      const state = this.gameState;
      const newRate = parseFloat(document.getElementById('cbrSlider').value);
      const rateChange = newRate - state.cbr;
      
      // Apply monetary policy effects (with some randomness)
      const inflationEffect = (state.cbr - newRate) * 0.4 + (Math.random() - 0.5) * 0.5;
      const growthEffect = (state.cbr - newRate) * 0.3 + (Math.random() - 0.5) * 0.5;
      const unemploymentEffect = (newRate - state.cbr) * 0.2 + (Math.random() - 0.5) * 0.3;
      
      // Update economic indicators
      state.inflation = Math.max(-1, state.inflation + inflationEffect);
      state.gdpGrowth = Math.max(-5, state.gdpGrowth + growthEffect);
      state.unemployment = Math.max(2, Math.min(25, state.unemployment + unemploymentEffect));
      state.cbr = newRate;
      
      // Update public trust based on performance
      let trustChange = 0;
      if (state.inflation >= 2 && state.inflation <= 7) trustChange += 3;
      else if (state.inflation > 10 || state.inflation < 0) trustChange -= 5;
      
      if (state.unemployment <= 7) trustChange += 2;
      else if (state.unemployment > 12) trustChange -= 3;
      
      if (state.gdpGrowth >= 4) trustChange += 2;
      else if (state.gdpGrowth < 0) trustChange -= 4;
      
      // Large rate changes reduce trust
      if (Math.abs(rateChange) > 2) trustChange -= 2;
      
      state.publicTrust = Math.max(0, Math.min(100, state.publicTrust + trustChange));
      
      // Calculate score
      let quarterScore = 0;
      if (state.inflation >= 2 && state.inflation <= 7) quarterScore += 10;
      if (state.unemployment <= 7) quarterScore += 10;
      if (state.gdpGrowth >= 4) quarterScore += 10;
      state.score += quarterScore;
      
      // Advance time
      state.quarter++;
      if (state.quarter % 4 === 1) state.year++;
      
      // Record history
      state.history.push({
        quarter: `Q${((state.quarter - 1) % 4) + 1} ${state.year}`,
        inflation: state.inflation,
        gdpGrowth: state.gdpGrowth,
        unemployment: state.unemployment,
        cbr: state.cbr
      });
      
      // Check game end conditions
      if (state.quarter > 12) {
        this.endGame(true);
        return;
      }
      
      if (state.publicTrust <= 0) {
        this.endGame(false, 'You have lost public confidence and been removed from office.');
        return;
      }
      
      if (state.inflation > 20 || state.gdpGrowth < -5 || state.unemployment > 20) {
        this.endGame(false, 'Economic collapse! The economy has entered a severe crisis.');
        return;
      }
      
      this.renderGameScreen();
    },
    
    renderChart() {
      const ctx = document.getElementById('economicChart')?.getContext('2d');
      if (!ctx) return;
      
      const history = this.gameState.history;
      const labels = history.map(h => h.quarter);
      
      if (this.chart) this.chart.destroy();
      
      this.chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Inflation %',
              data: history.map(h => h.inflation),
              borderColor: '#ef4444',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              tension: 0.3,
              yAxisID: 'y'
            },
            {
              label: 'GDP Growth %',
              data: history.map(h => h.gdpGrowth),
              borderColor: '#10b981',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              tension: 0.3,
              yAxisID: 'y'
            },
            {
              label: 'CBR %',
              data: history.map(h => h.cbr),
              borderColor: '#6366f1',
              borderDash: [5, 5],
              tension: 0.3,
              yAxisID: 'y'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: {
            mode: 'index',
            intersect: false
          },
          scales: {
            y: {
              beginAtZero: false,
              grid: { color: 'rgba(0,0,0,0.1)' },
              ticks: { color: '#64748b' }
            },
            x: {
              grid: { display: false },
              ticks: { color: '#64748b', maxRotation: 45 }
            }
          },
          plugins: {
            legend: {
              labels: { color: '#1e293b', usePointStyle: true }
            }
          }
        }
      });
    },
    
    endGame(won, message) {
      const state = this.gameState;
      state.gameOver = true;
      state.won = won;
      
      const container = document.getElementById('simulationContainer');
      
      // Calculate final performance
      const avgInflation = state.history.reduce((a, h) => a + h.inflation, 0) / state.history.length;
      const avgGrowth = state.history.reduce((a, h) => a + h.gdpGrowth, 0) / state.history.length;
      const avgUnemployment = state.history.reduce((a, h) => a + h.unemployment, 0) / state.history.length;
      
      container.innerHTML = `
        <div style="padding: 2rem; max-width: 700px; margin: 0 auto; text-align: center;">
          <div style="font-size: 5rem; margin-bottom: 1rem;">${won ? '🏆' : '📉'}</div>
          <h1 style="font-size: 2.5rem; margin-bottom: 1rem; color: ${won ? 'var(--success)' : 'var(--danger)'};">
            ${won ? 'Congratulations, Governor!' : 'Game Over'}
          </h1>
          <p style="font-size: 1.25rem; color: var(--text-secondary); margin-bottom: 2rem;">
            ${won 
              ? 'You successfully guided the economy through 3 years of challenges. The nation thanks you for your service.' 
              : message || 'Your tenure as Central Bank Governor has ended.'}
          </p>
          
          <div style="background: var(--bg-card); border-radius: var(--radius-lg); padding: 2rem; margin-bottom: 2rem;">
            <h3 style="margin-bottom: 1.5rem;">Final Performance</h3>
            
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1.5rem;">
              <div style="padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md);">
                <small style="color: var(--text-muted);">Final Score</small>
                <div style="font-size: 2rem; font-weight: 700; color: var(--primary);">${state.score}</div>
              </div>
              <div style="padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md);">
                <small style="color: var(--text-muted);">Public Trust</small>
                <div style="font-size: 2rem; font-weight: 700; color: ${state.publicTrust >= 60 ? 'var(--success)' : 'var(--accent)'};">${state.publicTrust}%</div>
              </div>
            </div>
            
            <div style="text-align: left; line-height: 2;">
              <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border);">
                <span>Average Inflation:</span>
                <strong style="color: ${avgInflation >= 2 && avgInflation <= 7 ? 'var(--success)' : 'var(--accent)'}">${avgInflation.toFixed(1)}%</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border);">
                <span>Average GDP Growth:</span>
                <strong style="color: ${avgGrowth >= 4 ? 'var(--success)' : 'var(--accent)'}">${avgGrowth.toFixed(1)}%</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border);">
                <span>Average Unemployment:</span>
                <strong style="color: ${avgUnemployment <= 7 ? 'var(--success)' : 'var(--accent)'}">${avgUnemployment.toFixed(1)}%</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 0.5rem 0;">
                <span>Quarters Served:</span>
                <strong>${state.quarter - 1}</strong>
              </div>
            </div>
          </div>
          
          <div style="display: flex; gap: 1rem; justify-content: center;">
            <button onclick="Simulations.central_bank_policy.startGame()" 
                    style="padding: 1rem 2rem; background: var(--primary); color: white; border: none; border-radius: var(--radius-md); cursor: pointer; font-weight: 600;">
              🔄 Play Again
            </button>
            <button onclick="Simulations.central_bank_policy.showWelcomeScreen(document.getElementById('simulationContainer'))" 
                    style="padding: 1rem 2rem; background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border); border-radius: var(--radius-md); cursor: pointer;">
              📖 How to Play
            </button>
          </div>
        </div>
      `;
    }
  }
};

// Make globally available for browser
if (typeof window !== 'undefined') {
  window.Simulations = Simulations;
}

// Export for use in Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Simulations;
}
