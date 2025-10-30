// ----------------------------------------------------
// Hair Care Consultation - Interactive Script
// Author: Bhargava Ram
// ----------------------------------------------------

// Store user data
let userData = { 
    hairType: '', 
    problems: [] 
};

let currentStep = 1;

// ----------------------------
// Step 1: Hair Type Selection
// ----------------------------
document.querySelectorAll('#hairTypeOptions .option').forEach(option => {
    option.addEventListener('click', function() {
        // Deselect all options first
        document.querySelectorAll('#hairTypeOptions .option').forEach(o => o.classList.remove('selected'));
        
        // Highlight the selected one
        this.classList.add('selected');
        userData.hairType = this.dataset.value;

        // Enable the "Next" button
        document.getElementById('nextStep1').disabled = false;
    });
});

document.getElementById('nextStep1').addEventListener('click', () => goToStep(2));


// ----------------------------
// Step 2: Hair Problems Selection
// ----------------------------
document.querySelectorAll('#problemOptions input').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const label = this.closest('.checkbox-option');

        if (this.checked) {
            label.classList.add('selected');
            userData.problems.push(this.value);
        } else {
            label.classList.remove('selected');
            userData.problems = userData.problems.filter(p => p !== this.value);
        }

        // Enable "Get Results" only when at least one concern is selected
        document.getElementById('getResults').disabled = userData.problems.length === 0;
    });
});

document.getElementById('getResults').addEventListener('click', () => {
    generateResults();
    goToStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ----------------------------
// Navigation & Progress Bar
// ----------------------------
function goToStep(step) {
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    document.getElementById('step' + step).classList.add('active');
    currentStep = step;
    updateProgress();
}

function updateProgress() {
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        const progress = (currentStep / 3) * 100;
        progressBar.style.width = progress + '%';
    }
}


// ----------------------------
// Generate Results
// ----------------------------
function generateResults() {
    const recommendations = getRecommendations(userData.hairType, userData.problems);
    const container = document.getElementById('resultsContainer');

    let html = `
        <h1>Your Personalized Hair Care Routine</h1>
        <p class="subtitle">Based on your ${userData.hairType} hair type and selected concerns</p>
    `;

    // Solutions
    html += `<div class="result-section"><h3>Solutions for Your Concerns</h3><ul>`;
    recommendations.solutions.forEach(s => html += `<li>${s}</li>`);
    html += `</ul></div>`;

    // Shampoos
    html += `<div class="result-section"><h3>Recommended Shampoos</h3>`;
    recommendations.shampoos.forEach(p => {
        html += `<div class="product"><h4>${p.name}</h4><p>${p.description}</p><span class="usage-badge">${p.usage}</span></div>`;
    });
    html += `</div>`;

    // Conditioners
    html += `<div class="result-section"><h3>Recommended Conditioners</h3>`;
    recommendations.conditioners.forEach(p => {
        html += `<div class="product"><h4>${p.name}</h4><p>${p.description}</p><span class="usage-badge">${p.usage}</span></div>`;
    });
    html += `</div>`;

    // Oils
    html += `<div class="result-section"><h3>Recommended Hair Oils</h3>`;
    recommendations.oils.forEach(p => {
        html += `<div class="product"><h4>${p.name}</h4><p>${p.description}</p><span class="usage-badge">${p.usage}</span></div>`;
    });
    html += `</div>`;

    container.innerHTML = html;
}


// ----------------------------
// Recommendation Logic
// ----------------------------
function getRecommendations(hairType, problems) {
    const recs = { solutions: [], shampoos: [], conditioners: [], oils: [] };

    // Hair concerns
    problems.forEach(problem => {
        switch(problem) {
            case 'dryness':
                recs.solutions.push('Use deep conditioning masks weekly to restore moisture and hydration');
                recs.solutions.push('Avoid hot water when washing - use lukewarm water instead');
                break;
            case 'oiliness':
                recs.solutions.push('Focus shampoo on scalp and avoid over-conditioning roots');
                recs.solutions.push('Use dry shampoo between washes to absorb excess oil');
                break;
            case 'dandruff':
                recs.solutions.push('Use anti-dandruff treatments with zinc pyrithione or ketoconazole');
                recs.solutions.push('Massage scalp gently while shampooing to remove flakes');
                break;
            case 'frizz':
                recs.solutions.push('Apply leave-in conditioner or anti-frizz serum to damp hair');
                recs.solutions.push('Use a microfiber towel or t-shirt to dry hair instead of regular towels');
                break;
            case 'thinning':
                recs.solutions.push('Look for products with biotin, caffeine, and peptides to strengthen hair');
                recs.solutions.push('Be gentle when brushing and avoid tight hairstyles');
                break;
            case 'damage':
                recs.solutions.push('Get regular trims every 6-8 weeks to remove split ends');
                recs.solutions.push('Use heat protectant spray before any heat styling');
                break;
            case 'dullness':
                recs.solutions.push('Rinse with cool water to seal cuticles and add shine');
                recs.solutions.push('Use clarifying shampoo once a month to remove product buildup');
                break;
        }
    });

    // Shampoos
    if (problems.includes('dandruff')) {
        recs.shampoos.push({
            name: 'Nizoral Anti-Dandruff Shampoo',
            description: 'Contains ketoconazole to fight dandruff-causing fungus. Clinically proven to control flaking and itching.',
            usage: '2-3 times per week'
        });
    }

    if (problems.includes('oiliness')) {
        recs.shampoos.push({
            name: 'Neutrogena Anti-Residue Clarifying Shampoo',
            description: 'Removes up to 90% of heavy buildup. Perfect for oily scalp and removing excess sebum.',
            usage: 'Once a week'
        });
    } else if (problems.includes('dryness') || hairType === 'curly' || hairType === 'coily') {
        recs.shampoos.push({
            name: 'SheaMoisture Coconut & Hibiscus Curl & Shine Shampoo',
            description: 'Sulfate-free formula with coconut oil and silk protein. Gently cleanses while maintaining moisture.',
            usage: '2-3 times per week'
        });
    }

    if (problems.includes('thinning')) {
        recs.shampoos.push({
            name: 'Nioxin System Cleanser',
            description: 'Removes buildup and provides thicker-looking hair. Contains biotin and niacin to strengthen.',
            usage: 'Daily or every other day'
        });
    }

    if (hairType === 'straight' && !problems.includes('oiliness')) {
        recs.shampoos.push({
            name: 'L\'Oréal Paris EverPure Sulfate-Free Shampoo',
            description: 'Color-safe, gentle cleansing with rosemary and juniper. Ideal for straight hair types.',
            usage: '3-4 times per week'
        });
    }

    // Conditioners
    if (problems.includes('damage') || problems.includes('dryness')) {
        recs.conditioners.push({
            name: 'Olaplex No. 5 Bond Maintenance Conditioner',
            description: 'Repairs broken bonds in damaged hair. Adds incredible shine and manageability.',
            usage: 'Every wash'
        });
    }

    if (problems.includes('frizz') || hairType === 'curly' || hairType === 'wavy') {
        recs.conditioners.push({
            name: 'Moroccanoil Hydrating Conditioner',
            description: 'Infused with argan oil to detangle and fight frizz. Leaves hair soft and shiny.',
            usage: 'Every wash'
        });
    }

    if (hairType === 'coily') {
        recs.conditioners.push({
            name: 'Aunt Jackie\'s Curls & Coils Quench Moisture Intensive Leave-In',
            description: 'Ultra-moisturizing formula with shea butter. Perfect for coily hair that needs deep hydration.',
            usage: 'Every wash + leave-in daily'
        });
    }

    if (problems.includes('thinning')) {
        recs.conditioners.push({
            name: 'Pura D\'or Anti-Thinning Conditioner',
            description: 'Biotin-rich formula that strengthens hair follicles. Helps reduce breakage and thinning.',
            usage: 'Every wash'
        });
    }

    // Oils
    if (problems.includes('dryness') || hairType === 'curly' || hairType === 'coily') {
        recs.oils.push({
            name: 'Argan Oil (Pure Moroccan Oil)',
            description: 'Rich in vitamin E and fatty acids. Perfect for deep conditioning and adding shine to dry, coarse hair.',
            usage: '2-3 times per week'
        });
    }

    if (problems.includes('thinning')) {
        recs.oils.push({
            name: 'Castor Oil (Cold-Pressed)',
            description: 'Promotes hair growth and thickness. Massage into scalp to stimulate hair follicles.',
            usage: '2 times per week (scalp massage)'
        });
        recs.oils.push({
            name: 'Rosemary Essential Oil (diluted)',
            description: 'Studies show it\'s as effective as minoxidil for hair growth. Mix with carrier oil before applying.',
            usage: '3-4 times per week'
        });
    }

    if (problems.includes('frizz') || problems.includes('damage')) {
        recs.oils.push({
            name: 'Coconut Oil (Virgin/Unrefined)',
            description: 'Penetrates hair shaft to prevent protein loss. Use as pre-wash treatment for smoother hair.',
            usage: 'Once a week (overnight treatment)'
        });
    }

    if (hairType === 'straight' || problems.includes('oiliness')) {
        recs.oils.push({
            name: 'Jojoba Oil',
            description: 'Lightweight oil that mimics scalp\'s natural sebum. Won\'t weigh down fine hair.',
            usage: '1-2 times per week (small amount on ends)'
        });
    }

    if (problems.includes('dandruff')) {
        recs.oils.push({
            name: 'Tea Tree Oil (diluted)',
            description: 'Natural antifungal properties fight dandruff. Mix a few drops with carrier oil and massage into scalp.',
            usage: '2 times per week'
        });
    }

    return recs;
}

// Initialize progress bar
updateProgress();
