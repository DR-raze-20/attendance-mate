// ========== TAB SWITCHING ==========
function switchTab(tab) {
    // Hide both tabs
    document.getElementById('currentTab').classList.remove('active');
    document.getElementById('futureTab').classList.remove('active');
    
    // Remove active class from both buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    if (tab === 'current') {
        document.getElementById('currentTab').classList.add('active');
        document.querySelector('.tab-btn:first-child').classList.add('active');
    } else {
        document.getElementById('futureTab').classList.add('active');
        document.querySelector('.tab-btn:last-child').classList.add('active');
        // Set default date when opening future tab
        setDefaultDate();
    }
}

// ========== CURRENT CALCULATOR ==========
function calculateCurrent() {
    const total = parseFloat(document.getElementById('totalClasses').value);
    const attended = parseFloat(document.getElementById('attendedClasses').value);
    
    // Validation
    if (isNaN(total) || isNaN(attended)) {
        showCurrentResult('error', 'Please enter valid numbers');
        return;
    }
    
    if (total <= 0) {
        showCurrentResult('error', 'Total classes must be greater than 0');
        return;
    }
    
    if (attended < 0 || attended > total) {
        showCurrentResult('error', `Attended classes must be between 0 and ${total}`);
        return;
    }
    
    // Calculate percentage
    const percentage = (attended / total) * 100;
    const required = 75;
    let status = '';
    let colorClass = '';
    let message = '';
    let bunkable = 0;
    let needed = 0;
    
    if (percentage >= required) {
        status = 'Safe Attendance ✅';
        colorClass = 'safe';
        // Calculate how many they can bunk
        bunkable = Math.floor((attended - (required * total / 100)) / (required / 100));
        message = `You can bunk <strong>${bunkable}</strong> class${bunkable !== 1 ? 'es' : ''} while staying above ${required}%.`;
    } else {
        status = 'Low Attendance ⚠️';
        colorClass = 'danger';
        // Calculate how many they need to attend consecutively
        needed = Math.ceil(((required * (total + 100)) / 100) - attended);
        message = `You need to attend <strong>${needed}</strong> more class${needed !== 1 ? 'es' : ''} consecutively to reach ${required}%.`;
    }
    
    const resultHTML = `
        <div class="percentage ${colorClass}">${percentage.toFixed(2)}%</div>
        <div class="status ${colorClass}">${status}</div>
        <div class="info-line">${message}</div>
        <div class="info-line">📊 ${attended} / ${total} classes attended</div>
    `;
    
    document.getElementById('currentResult').innerHTML = resultHTML;
}

function showCurrentResult(type, message) {
    const resultHTML = `
        <div class="status danger" style="background:#FEE2E2; color:#991B1B;">
            ⚠️ ${message}
        </div>
    `;
    document.getElementById('currentResult').innerHTML = resultHTML;
}

function resetCurrent() {
    document.getElementById('totalClasses').value = '100';
    document.getElementById('attendedClasses').value = '85';
    calculateCurrent();
}

// ========== FUTURE PREDICTOR (FIXED LOGIC) ==========

function setDefaultDate() {
    const dateInput = document.getElementById('targetDate');
    if (!dateInput.value) {
        const today = new Date();
        const future = new Date(today);
        future.setMonth(today.getMonth() + 1);
        dateInput.value = future.toISOString().split('T')[0];
    }
}

function isOddWeek(date) {
    // Get week number of the year
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
    const weekNum = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
    return weekNum % 2 === 1;
}

function calculateFuture() {
    // Get current values
    const currentTotal = parseFloat(document.getElementById('currentTotal').value);
    const currentAttended = parseFloat(document.getElementById('currentAttended').value);
    
    // Get schedule
    const schedule = {
        mon: parseFloat(document.getElementById('mon').value) || 0,
        tue: parseFloat(document.getElementById('tue').value) || 0,
        wed: parseFloat(document.getElementById('wed').value) || 0,
        thu: parseFloat(document.getElementById('thu').value) || 0,
        fri: parseFloat(document.getElementById('fri').value) || 0,
        sat: parseFloat(document.getElementById('sat').value) || 0
    };
    
    const targetDate = new Date(document.getElementById('targetDate').value);
    const holidays = parseFloat(document.getElementById('holidays').value) || 0;
    const oddSaturdayOff = document.getElementById('oddSaturdayOff').checked;
    const skipFuture = parseFloat(document.getElementById('skipFuture').value) || 0;
    const today = new Date();
    
    // Validation
    if (isNaN(currentTotal) || isNaN(currentAttended) || currentTotal <= 0) {
        showFutureResult('error', 'Please enter valid current totals');
        return;
    }
    
    if (currentAttended < 0 || currentAttended > currentTotal) {
        showFutureResult('error', `Attended must be between 0 and ${currentTotal}`);
        return;
    }
    
    if (targetDate <= today) {
        showFutureResult('error', 'Target date must be in the future');
        return;
    }
    
    // Calculate future classes
    let futureClasses = 0;
    let currentDate = new Date(today);
    currentDate.setHours(0, 0, 0, 0);
    
    while (currentDate <= targetDate) {
        const day = currentDate.getDay(); // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
        
        // Skip Sundays
        if (day !== 0) {
            let classesToday = 0;
            
            // Assign classes based on day
            if (day === 1) classesToday = schedule.mon;
            else if (day === 2) classesToday = schedule.tue;
            else if (day === 3) classesToday = schedule.wed;
            else if (day === 4) classesToday = schedule.thu;
            else if (day === 5) classesToday = schedule.fri;
            else if (day === 6) classesToday = schedule.sat;
            
            // Check odd Saturday rule
            if (day === 6 && oddSaturdayOff && isOddWeek(currentDate)) {
                classesToday = 0;
            }
            
            futureClasses += classesToday;
        }
        
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    // Subtract holidays
    futureClasses -= holidays;
    if (futureClasses < 0) futureClasses = 0;
    
    // Apply skip future
    const attendedFuture = futureClasses - skipFuture;
    const finalAttended = currentAttended + attendedFuture;
    const finalTotal = currentTotal + futureClasses;
    const finalPercentage = (finalAttended / finalTotal) * 100;
    
    // Calculate target analysis (75%)
    const target = 75;
    let targetMessage = '';
    
    if (finalPercentage >= target) {
        const extra = Math.floor((finalAttended - (target * finalTotal / 100)) / (target / 100));
        targetMessage = `✅ You can skip up to <strong>${extra}</strong> more class${extra !== 1 ? 'es' : ''} and still stay above ${target}%.`;
    } else {
        const needed = Math.ceil(((target * finalTotal) / 100) - finalAttended);
        targetMessage = `⚠️ You need to attend <strong>${needed}</strong> more class${needed !== 1 ? 'es' : ''} to reach ${target}%.`;
    }
    
    // Determine status color
    let percentageClass = '';
    if (finalPercentage >= target) percentageClass = 'safe';
    else if (finalPercentage >= 65) percentageClass = 'warning';
    else percentageClass = 'danger';
    
    let statusText = '';
    if (finalPercentage >= target) statusText = 'Good Standing ✅';
    else if (finalPercentage >= 65) statusText = 'At Risk ⚠️';
    else statusText = 'Critical Danger ❌';
    
    const resultHTML = `
        <div class="percentage ${percentageClass}">${finalPercentage.toFixed(2)}%</div>
        <div class="status ${percentageClass}">${statusText}</div>
        
        <div class="info-line">📊 ${finalAttended} / ${finalTotal} total classes</div>
        <div class="info-line">📅 Future classes: ${futureClasses} (${holidays} holidays)</div>
        
        ${skipFuture > 0 ? `<div class="info-line">⏭️ You plan to skip: ${skipFuture} classes</div>` : ''}
        ${attendedFuture < 0 ? `<div class="status danger">⚠️ You cannot skip more than ${futureClasses} classes!</div>` : ''}
        
        <hr>
        
        <div class="info-line"><strong>🎯 Target Analysis (${target}% required):</strong></div>
        <div class="info-line">${targetMessage}</div>
        
        ${finalPercentage < target ? `<div class="info-line">💡 Tip: Attend ${Math.ceil((target * finalTotal / 100) - finalAttended)} of the next ${futureClasses} classes.</div>` : ''}
    `;
    
    document.getElementById('futureResult').innerHTML = resultHTML;
}

function showFutureResult(type, message) {
    const resultHTML = `
        <div class="status danger" style="background:#FEE2E2; color:#991B1B;">
            ⚠️ ${message}
        </div>
    `;
    document.getElementById('futureResult').innerHTML = resultHTML;
}

function resetFuture() {
    document.getElementById('currentTotal').value = '100';
    document.getElementById('currentAttended').value = '75';
    document.getElementById('mon').value = '0';
    document.getElementById('tue').value = '0';
    document.getElementById('wed').value = '0';
    document.getElementById('thu').value = '0';
    document.getElementById('fri').value = '0';
    document.getElementById('sat').value = '0';
    document.getElementById('holidays').value = '0';
    document.getElementById('skipFuture').value = '0';
    document.getElementById('oddSaturdayOff').checked = false;
    setDefaultDate();
    calculateFuture();
}

// ========== INITIALIZE ON PAGE LOAD ==========
window.onload = function() {
    calculateCurrent();
    setDefaultDate();
    calculateFuture();
};