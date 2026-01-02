// State colors
const stateColors = {
    'rajasthan': '#9333ea',
    'gujarat': '#ea580c',
    'maharashtra': '#2563eb',
    'madhya-pradesh': '#16a34a',
    'uttar-pradesh': '#dc2626',
    'bihar': '#0891b2',
    'west-bengal': '#ca8a04',
    'odisha': '#7c3aed',
    'chhattisgarh': '#059669',
    'jharkhand': '#8b5cf6',
    'assam': '#0284c7',
    'karnataka': '#c026d3',
    'andhra-pradesh': '#db2777',
    'tamil-nadu': '#2563eb',
    'telangana': '#7c3aed',
    'kerala': '#059669',
    'punjab': '#d97706',
    'haryana': '#0891b2',
    'delhi': '#dc2626',
    'himachal-pradesh': '#16a34a',
    'uttarakhand': '#2563eb',
    'jammu-kashmir': '#9333ea',
    'goa': '#ea580c',
    'arunachal-pradesh': '#16a34a',
    'manipur': '#c026d3',
    'meghalaya': '#0891b2',
    'mizoram': '#db2777',
    'nagaland': '#059669',
    'sikkim': '#7c3aed',
    'tripura': '#d97706'
};

// Capital coordinates
const capitals = {
    'jammu-kashmir': { name: 'Srinagar', x: 335, y: 110 },
    'ladakh': { name: 'Leh', x: 450, y: 105 },
    'himachal-pradesh': { name: 'Shimla', x: 315, y: 165 },
    'punjab': { name: 'Chandigarh', x: 285, y: 195 },
    'haryana': { name: 'Chandigarh', x: 285, y: 195 },
    'delhi': { name: 'New Delhi', x: 308, y: 227 },
    'uttarakhand': { name: 'Dehradun', x: 370, y: 205 },
    'uttar-pradesh': { name: 'Lucknow', x: 450, y: 280 },
    'rajasthan': { name: 'Jaipur', x: 180, y: 300 },
    'gujarat': { name: 'Gandhinagar', x: 160, y: 450 },
    'goa': { name: 'Panaji', x: 273, y: 635 },
    'madhya-pradesh': { name: 'Bhopal', x: 400, y: 420 },
    'bihar': { name: 'Patna', x: 590, y: 345 },
    'jharkhand': { name: 'Ranchi', x: 610, y: 455 },
    'chhattisgarh': { name: 'Raipur', x: 530, y: 540 },
    'west-bengal': { name: 'Kolkata', x: 675, y: 480 },
    'sikkim': { name: 'Gangtok', x: 700, y: 345 },
    'assam': { name: 'Dispur', x: 770, y: 390 },
    'arunachal-pradesh': { name: 'Itanagar', x: 830, y: 305 },
    'nagaland': { name: 'Kohima', x: 840, y: 405 },
    'manipur': { name: 'Imphal', x: 825, y: 450 },
    'mizoram': { name: 'Aizawl', x: 808, y: 495 },
    'tripura': { name: 'Agartala', x: 758, y: 465 },
    'meghalaya': { name: 'Shillong', x: 745, y: 435 },
    'odisha': { name: 'Bhubaneswar', x: 640, y: 575 },
    'maharashtra': { name: 'Mumbai', x: 330, y: 580 },
    'telangana': { name: 'Hyderabad', x: 458, y: 625 },
    'andhra-pradesh': { name: 'Amaravati', x: 500, y: 685 },
    'karnataka': { name: 'Bengaluru', x: 365, y: 735 },
    'kerala': { name: 'Thiruvananthapuram', x: 285, y: 870 },
    'tamil-nadu': { name: 'Chennai', x: 480, y: 880 },
    'andaman-nicobar': { name: 'Port Blair', x: 880, y: 750 },
    'lakshadweep': { name: 'Kavaratti', x: 185, y: 815 },
    'puducherry': { name: 'Puducherry', x: 420, y: 870 }
};

// State paths (accurate India map coordinates)
const statePaths = {
    'jammu-kashmir': 'M 280 60 L 320 50 L 360 70 L 380 90 L 390 120 L 370 140 L 350 150 L 320 145 L 290 130 L 270 100 Z',
    'ladakh': 'M 390 80 L 430 70 L 470 80 L 490 100 L 480 130 L 450 140 L 420 135 L 395 120 Z',
    'himachal-pradesh': 'M 280 150 L 320 145 L 350 150 L 360 170 L 340 185 L 310 180 L 285 170 Z',
    'punjab': 'M 260 175 L 285 170 L 310 180 L 320 200 L 300 215 L 270 210 L 250 195 Z',
    'haryana': 'M 270 210 L 300 215 L 320 200 L 340 210 L 330 235 L 310 245 L 285 235 Z',
    'delhi': 'M 300 220 L 315 225 L 315 235 L 300 235 Z',
    'uttarakhand': 'M 340 185 L 370 180 L 400 190 L 410 210 L 390 230 L 360 225 L 340 210 Z',
    'uttar-pradesh': 'M 330 235 L 390 230 L 450 240 L 510 250 L 540 270 L 550 300 L 530 330 L 490 340 L 450 335 L 410 320 L 370 310 L 340 295 L 320 270 L 310 245 Z',
    'rajasthan': 'M 150 230 L 200 215 L 250 225 L 285 235 L 310 245 L 320 270 L 310 310 L 280 350 L 250 380 L 220 390 L 190 385 L 160 370 L 140 345 L 125 310 L 120 270 L 130 240 Z',
    'gujarat': 'M 120 380 L 160 370 L 190 385 L 220 390 L 240 415 L 235 450 L 220 485 L 195 510 L 165 520 L 135 515 L 110 490 L 95 455 L 100 420 Z',
    'madhya-pradesh': 'M 250 380 L 310 350 L 370 360 L 420 370 L 460 385 L 490 400 L 510 430 L 505 465 L 480 490 L 440 500 L 395 505 L 350 500 L 310 485 L 280 460 L 260 430 L 245 400 Z',
    'bihar': 'M 550 300 L 590 310 L 630 320 L 660 340 L 670 370 L 660 395 L 630 405 L 595 400 L 560 385 L 540 360 L 530 330 Z',
    'jharkhand': 'M 595 405 L 630 410 L 650 430 L 660 460 L 645 485 L 615 495 L 580 490 L 555 475 L 545 450 L 555 425 L 575 410 Z',
    'west-bengal': 'M 660 395 L 695 410 L 720 440 L 725 475 L 715 510 L 690 535 L 660 545 L 635 535 L 615 510 L 625 480 L 645 455 L 665 430 Z',
    'sikkim': 'M 690 325 L 710 330 L 720 345 L 710 360 L 690 355 Z',
    'arunachal-pradesh': 'M 750 280 L 820 270 L 870 285 L 890 310 L 880 345 L 850 360 L 810 355 L 770 340 L 740 320 Z',
    'assam': 'M 720 360 L 770 355 L 810 365 L 830 385 L 820 415 L 785 425 L 750 420 L 725 405 Z',
    'nagaland': 'M 830 385 L 850 390 L 860 410 L 850 430 L 830 425 L 820 410 Z',
    'manipur': 'M 820 425 L 840 435 L 845 455 L 835 470 L 815 465 L 810 445 Z',
    'mizoram': 'M 810 470 L 825 485 L 820 510 L 800 515 L 790 495 Z',
    'tripura': 'M 750 450 L 775 455 L 780 475 L 765 485 L 745 480 Z',
    'meghalaya': 'M 730 420 L 760 425 L 770 445 L 755 455 L 735 450 Z',
    'odisha': 'M 615 495 L 660 505 L 685 535 L 690 570 L 675 605 L 645 620 L 610 615 L 580 595 L 570 560 L 580 525 Z',
    'chhattisgarh': 'M 510 465 L 545 475 L 580 490 L 590 525 L 580 560 L 550 575 L 515 570 L 485 550 L 470 520 L 480 490 Z',
    'maharashtra': 'M 235 510 L 310 485 L 360 500 L 410 515 L 450 535 L 470 560 L 465 595 L 440 625 L 400 640 L 350 645 L 300 635 L 260 615 L 230 585 L 220 550 Z',
    'goa': 'M 260 615 L 280 625 L 285 645 L 270 655 L 255 645 Z',
    'karnataka': 'M 285 645 L 350 645 L 400 655 L 440 675 L 460 710 L 450 750 L 415 780 L 370 795 L 325 790 L 290 770 L 270 740 L 265 705 L 275 670 Z',
    'andhra-pradesh': 'M 465 595 L 500 610 L 530 640 L 545 675 L 540 710 L 520 740 L 485 760 L 450 755 L 425 735 L 420 700 L 435 665 L 455 630 Z',
    'telangana': 'M 440 555 L 470 560 L 500 580 L 510 610 L 500 640 L 475 650 L 445 640 L 425 615 L 425 580 Z',
    'tamil-nadu': 'M 370 795 L 420 805 L 460 825 L 480 860 L 475 900 L 450 935 L 410 955 L 365 960 L 325 945 L 300 915 L 290 875 L 300 840 L 330 815 Z',
    'kerala': 'M 290 770 L 325 790 L 340 825 L 340 865 L 330 905 L 305 935 L 275 945 L 255 925 L 250 885 L 260 845 L 275 805 Z'
};

// Global variables
let selectedState = null;
let currentView = 'map';

// Initialize map
function initMap() {
    const svg = document.getElementById('indiaMap');
    
    // Create all states
    Object.keys(statePaths).forEach(stateId => {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('id', stateId);
        path.setAttribute('d', statePaths[stateId]);
        path.setAttribute('class', 'state-path');
        path.style.fill = '#d1d5db';
        
        path.addEventListener('mouseenter', () => handleStateHover(stateId, true));
        path.addEventListener('mouseleave', () => handleStateHover(stateId, false));
        path.addEventListener('click', () => handleStateClick(stateId));
        
        svg.appendChild(path);
    });
    
    // Create capital markers
    Object.keys(capitals).forEach(stateId => {
        const capital = capitals[stateId];
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', capital.x);
        circle.setAttribute('cy', capital.y);
        circle.setAttribute('r', '5');
        circle.setAttribute('class', 'capital-marker');
        circle.setAttribute('data-capital', capital.name);
        circle.setAttribute('data-state', stateId);
        
        circle.addEventListener('mouseenter', (e) => handleCapitalHover(e, capital.name, true));
        circle.addEventListener('mouseleave', () => handleCapitalHover(null, null, false));
        circle.addEventListener('click', () => handleStateClick(stateId));
        
        svg.appendChild(circle);
    });
    
    // Create Andaman & Nicobar
    const andamanGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    andamanGroup.setAttribute('class', 'island-group');
    andamanGroup.setAttribute('id', 'andaman-nicobar');
    
    const ellipse1 = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    ellipse1.setAttribute('cx', '880');
    ellipse1.setAttribute('cy', '700');
    ellipse1.setAttribute('rx', '25');
    ellipse1.setAttribute('ry', '80');
    ellipse1.setAttribute('fill', '#16a34a');
    ellipse1.setAttribute('opacity', '0.8');
    
    const ellipse2 = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    ellipse2.setAttribute('cx', '865');
    ellipse2.setAttribute('cy', '850');
    ellipse2.setAttribute('rx', '20');
    ellipse2.setAttribute('ry', '60');
    ellipse2.setAttribute('fill', '#16a34a');
    ellipse2.setAttribute('opacity', '0.8');
    
    andamanGroup.appendChild(ellipse1);
    andamanGroup.appendChild(ellipse2);
    andamanGroup.addEventListener('click', () => handleStateClick('andaman-nicobar'));
    andamanGroup.addEventListener('mouseenter', () => handleStateHover('andaman-nicobar', true));
    andamanGroup.addEventListener('mouseleave', () => handleStateHover('andaman-nicobar', false));
    svg.appendChild(andamanGroup);
    
    // Create Lakshadweep
    const lakshadweepGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    lakshadweepGroup.setAttribute('class', 'island-group');
    lakshadweepGroup.setAttribute('id', 'lakshadweep');
    
    [{ cx: 180, cy: 800, r: 6 }, { cx: 190, cy: 815, r: 5 }, { cx: 175, cy: 825, r: 4 }].forEach(c => {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', c.cx);
        circle.setAttribute('cy', c.cy);
        circle.setAttribute('r', c.r);
        circle.setAttribute('fill', '#0891b2');
        lakshadweepGroup.appendChild(circle);
    });
    
    lakshadweepGroup.addEventListener('click', () => handleStateClick('lakshadweep'));
    lakshadweepGroup.addEventListener('mouseenter', () => handleStateHover('lakshadweep', true));
    lakshadweepGroup.addEventListener('mouseleave', () => handleStateHover('lakshadweep', false));
    svg.appendChild(lakshadweepGroup);
    
    // Create Puducherry
    const puducherry = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    puducherry.setAttribute('cx', '420');
    puducherry.setAttribute('cy', '870');
    puducherry.setAttribute('r', '8');
    puducherry.setAttribute('fill', '#ea580c');
    puducherry.setAttribute('class', 'island-group');
    puducherry.setAttribute('id', 'puducherry');
    puducherry.addEventListener('click', () => handleStateClick('puducherry'));
    puducherry.addEventListener('mouseenter', () => handleStateHover('puducherry', true));
    puducherry.addEventListener('mouseleave', () => handleStateHover('puducherry', false));
    svg.appendChild(puducherry);
}

// Handle state hover
function handleStateHover(stateId, isHovering) {
    const tooltip = document.getElementById('tooltip');
    const stateData = indiaData[stateId];
    
    if (isHovering && stateData) {
        tooltip.textContent = stateData.name;
        tooltip.classList.remove('hidden');
        
        const element = document.getElementById(stateId);
        if (element && element.tagName === 'path') {
            const color = stateColors[stateId] || '#9ca3af';
            element.style.fill = selectedState === stateId ? color : `${color}dd`;
        }
    } else {
        tooltip.classList.add('hidden');
        
        const element = document.getElementById(stateId);
        if (element && element.tagName === 'path' && selectedState !== stateId) {
            element.style.fill = '#d1d5db';
        }
    }
}

// Handle capital hover
function handleCapitalHover(e, capitalName, isHovering) {
    const tooltip = document.getElementById('capitalTooltip');
    
    if (isHovering && capitalName) {
        tooltip.textContent = `📍 ${capitalName}`;
        tooltip.classList.remove('hidden');
    } else {
        tooltip.classList.add('hidden');
    }
}

// Handle state click
function handleStateClick(stateId) {
    selectedState = stateId;
    currentView = 'state';
    
    const element = document.getElementById(stateId);
    if (element && element.tagName === 'path') {
        const color = stateColors[stateId] || '#9ca3af';
        element.style.fill = color;
        element.classList.add('selected');
    }
    
    showStatePopup(stateId);
}

// Show state popup
function showStatePopup(stateId) {
    const stateData = indiaData[stateId];
    if (!stateData) return;
    
    document.getElementById('stateName').textContent = stateData.name;
    document.getElementById('stateCapital').textContent = stateData.capital;
    document.getElementById('districtCount').textContent = stateData.districtCount;
    
    const famousList = document.getElementById('famousList');
    famousList.innerHTML = '';
    stateData.famousFor.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        famousList.appendChild(li);
    });
    
    document.getElementById('statePopup').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Show districts
function showDistricts() {
    if (!selectedState) return;
    
    const stateData = indiaData[selectedState];
    if (!stateData) return;
    
    document.getElementById('districtStateName').textContent = `${stateData.name} - Districts`;
    document.getElementById('districtCountText').textContent = `${Object.keys(stateData.districts).length} Districts`;
    
    const districtsList = document.getElementById('districtsList');
    districtsList.innerHTML = '';
    
    Object.entries(stateData.districts).forEach(([name, info]) => {
        const card = document.createElement('div');
        card.className = 'district-card';
        card.innerHTML = `
            <div class="district-card-content">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <div>
                    <div class="district-name">${name}</div>
                    <div class="district-info-text">${info}</div>
                </div>
            </div>
        `;
        districtsList.appendChild(card);
    });
    
    document.getElementById('statePopup').classList.add('hidden');
    document.getElementById('districtsPopup').classList.remove('hidden');
}

// Close popup
function closePopup() {
    document.getElementById('statePopup').classList.add('hidden');
    document.getElementById('districtsPopup').classList.add('hidden');
    document.body.style.overflow = 'unset';
    
    if (selectedState) {
        const element = document.getElementById(selectedState);
        if (element && element.tagName === 'path') {
            element.style.fill = '#d1d5db';
            element.classList.remove('selected');
        }
        selectedState = null;
    }
}

// Back to state info
function backToState() {
    document.getElementById('districtsPopup').classList.add('hidden');
    document.getElementById('statePopup').classList.remove('hidden');
}

// Mouse move for tooltip
document.addEventListener('mousemove', (e) => {
    const tooltip = document.getElementById('tooltip');
    const capitalTooltip = document.getElementById('capitalTooltip');
    
    if (!tooltip.classList.contains('hidden')) {
        tooltip.style.left = `${e.clientX + 20}px`;
        tooltip.style.top = `${e.clientY - 40}px`;
    }
    
    if (!capitalTooltip.classList.contains('hidden')) {
        capitalTooltip.style.left = `${e.clientX + 20}px`;
        capitalTooltip.style.top = `${e.clientY - 35}px`;
    }
});

// Event listeners
document.getElementById('closePopup').addEventListener('click', closePopup);
document.getElementById('closeDistricts').addEventListener('click', closePopup);
document.getElementById('viewDistrictsBtn').addEventListener('click', showDistricts);
document.getElementById('backToState').addEventListener('click', backToState);

document.querySelectorAll('.popup-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', closePopup);
});

// Initialize
initMap();