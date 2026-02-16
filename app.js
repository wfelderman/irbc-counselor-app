// ============================================
// IRBC Counselor App - Main JavaScript
// ============================================

// App State
let userData = {
    name: '',
    cabin: '',
    team: '',
    house: ''
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    checkOnboarding();
    initializeEventListeners();
});

function checkOnboarding() {
    const savedData = localStorage.getItem('irbc-user-data');
    
    if (savedData) {
        userData = JSON.parse(savedData);
        applyTheme(userData.house);
        showApp();
        updateUserDisplay();
    } else {
        showOnboarding();
    }
}

function showOnboarding() {
    document.getElementById('onboarding').classList.add('active');
    document.getElementById('app').classList.remove('active');
}

function showApp() {
    document.getElementById('onboarding').classList.remove('active');
    document.getElementById('app').classList.add('active');
}

// ============================================
// ONBOARDING FORM
// ============================================

function initializeEventListeners() {
    // Cabin selection updates team
    const cabinSelect = document.getElementById('cabin-select');
    if (cabinSelect) {
        cabinSelect.addEventListener('change', updateTeamFromCabin);
    }
    
    // House selection
    const houseBtns = document.querySelectorAll('.house-btn');
    houseBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            houseBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            userData.house = btn.dataset.house;
        });
    });
    
    // Onboarding form submission
    const onboardingForm = document.getElementById('onboarding-form');
    if (onboardingForm) {
        onboardingForm.addEventListener('submit', handleOnboardingSubmit);
    }
    
    // Bottom navigation
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            if (section === 'more') {
                openMoreMenu();
            } else {
                navigateToSection(section);
            }
        });
    });
    
    // More menu
    document.querySelector('.more-menu-close')?.addEventListener('click', closeMoreMenu);
    document.querySelectorAll('.more-menu-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const section = item.dataset.section;
            if (section) {
                navigateToSection(section);
                closeMoreMenu();
            }
        });
    });
    
    // Change team button
    document.getElementById('change-team-btn')?.addEventListener('click', () => {
        if (confirm('This will reset your team info. Continue?')) {
            localStorage.removeItem('irbc-user-data');
            location.reload();
        }
    });
    
    // Competition tabs
    document.querySelectorAll('.comp-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            document.querySelectorAll('.comp-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.comp-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(`comp-${targetTab}`).classList.add('active');
        });
    });
    
    // Report tabs
    document.querySelectorAll('.report-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const reportType = tab.dataset.type;
            document.querySelectorAll('.report-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.report-form').forEach(f => f.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(`${reportType}-form`).classList.add('active');
        });
    });
    
    // Game rules
    document.querySelectorAll('.rule-card').forEach(card => {
        card.addEventListener('click', () => {
            const game = card.dataset.game;
            showGameRules(game);
        });
    });
    
    // Modal close
    document.querySelector('.modal-close')?.addEventListener('click', closeModal);
    document.getElementById('game-modal')?.addEventListener('click', (e) => {
        if (e.target.id === 'game-modal') {
            closeModal();
        }
    });
    
    // Verse form
    document.getElementById('verse-form')?.addEventListener('submit', handleVerseSubmit);
    
    // Set today's date for verse tracker
    const verseDateInput = document.getElementById('verse-date');
    if (verseDateInput) {
        verseDateInput.valueAsDate = new Date();
    }
}

function updateTeamFromCabin() {
    const cabin = document.getElementById('cabin-select').value;
    if (!cabin) return;
    
    const teamData = cabinTeamMap[cabin];
    if (teamData) {
        userData.cabin = cabin;
        userData.team = teamData.team;
        userData.house = teamData.house;
        
        const teamDisplay = document.getElementById('team-display');
        teamDisplay.innerHTML = `<span class="team-badge">${teamData.team}</span>`;
        
        // Auto-select house button
        document.querySelectorAll('.house-btn').forEach(btn => {
            btn.classList.remove('selected');
            if (btn.dataset.house === teamData.house) {
                btn.classList.add('selected');
            }
        });
    }
}

function handleOnboardingSubmit(e) {
    e.preventDefault();
    
    userData.name = document.getElementById('counselor-name').value;
    
    if (!userData.house) {
        alert('Please confirm your house (Blue or Red Team)');
        return;
    }
    
    // Save to localStorage
    localStorage.setItem('irbc-user-data', JSON.stringify(userData));
    
    // Apply theme and show app
    applyTheme(userData.house);
    showApp();
    updateUserDisplay();
}

function applyTheme(house) {
    if (house === 'red') {
        document.body.classList.add('red-theme');
    } else {
        document.body.classList.remove('red-theme');
    }
}

function updateUserDisplay() {
    // Update header
    document.querySelector('.user-name').textContent = userData.name;
    document.querySelector('.user-cabin').textContent = userData.cabin;
    
    // Update dashboard
    document.getElementById('dash-name').textContent = userData.name;
    document.getElementById('dash-cabin').textContent = userData.cabin;
    document.getElementById('dash-team').textContent = userData.team;
}

// ============================================
// NAVIGATION
// ============================================

function navigateToSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    document.getElementById(sectionId).classList.add('active');
    
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.section === sectionId) {
            btn.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function openMoreMenu() {
    document.getElementById('more-menu').classList.add('active');
}

function closeMoreMenu() {
    document.getElementById('more-menu').classList.remove('active');
}

// ============================================
// GAME RULES MODAL
// ============================================

function showGameRules(game) {
    const modal = document.getElementById('game-modal');
    const modalBody = document.getElementById('modal-body');
    
    let content = '';
    
    switch(game) {
        case 'squinney':
            content = `
                <h2>🏐 Squinney Ball</h2>
                <h3>Game Overview</h3>
                <p>Fast-paced, six-on-six team game played with a large rubber playground ball. Teams compete to score goals by hitting the ball into their opponent's goal while using fixed barrels as part of the gameplay field.</p>
                
                <h3>Teams & Setup</h3>
                <ul>
                    <li><strong>Players:</strong> 6 per team</li>
                    <li><strong>Barrels:</strong> 6 black barrels, 6 blue barrels (buried into ground)</li>
                    <li><strong>Goals:</strong> One on each end of field</li>
                    <li><strong>Ball:</strong> One large rubber playground ball</li>
                </ul>
                
                <h3>Game Objective</h3>
                <p>Score by hitting the ball into the opposing team's goal. The ball must completely cross the goal line to count.</p>
                <p><strong>Game ends when:</strong></p>
                <ul>
                    <li>A team reaches <strong>4 goals</strong>, OR</li>
                    <li><strong>4 minutes</strong> expires - team with most goals wins</li>
                </ul>
                
                <h3>Gameplay Rules</h3>
                <ul>
                    <li>Players must <strong>hit</strong> the ball with <strong>open hands only</strong> - No grabbing, scooping, or carrying</li>
                    <li><strong>Three-Hit Rule:</strong> A player may hit the ball up to 3 times per possession
                        <ul>
                            <li>On 3rd hit, must take a shot on goal OR pass to teammate</li>
                        </ul>
                    </li>
                    <li><strong>Rebounds:</strong> If shot rebounds, same player may hit again only if it's another shot on goal</li>
                    <li><strong>Goalies:</strong> May grab and throw the ball without any hit limitation</li>
                </ul>
                
                <h3>Dead Balls & Violations</h3>
                <ul>
                    <li><strong>Out of Bounds:</strong> Ball goes to nearest goalie on the side it landed</li>
                    <li><strong>Violations</strong> (ball goes to opposing goalie):
                        <ul>
                            <li>Grabbing the ball</li>
                            <li>Exceeding 3 hits</li>
                            <li>Illegal moves</li>
                        </ul>
                    </li>
                </ul>
                
                <h3>Accessibility Modification</h3>
                <p>If a player stands within 2 inches of the top barrel edge, they may use a stool to reach more easily. This helps younger or shorter players participate effectively.</p>
            `;
            break;
            
        case 'banner':
            content = `
                <h2>🚩 Banner Raid</h2>
                <h3>Game Overview</h3>
                <p>Teams compete to capture the opposing team's banner while defending their own. Strategy and speed are key!</p>
                
                <h3>Basic Rules</h3>
                <ul>
                    <li>Each team has a banner placed at their base</li>
                    <li>Players attempt to steal the opposing team's banner</li>
                    <li>If tagged in enemy territory, player is sent to jail</li>
                    <li>Teammates can free jailed players by tagging them</li>
                    <li>First team to bring enemy banner to their base wins</li>
                </ul>
                
                <p><em>Full rules available from activity leaders</em></p>
            `;
            break;
            
        case 'citadel':
            content = `
                <h2>🏰 Citadel Smash</h2>
                <h3>Game Overview</h3>
                <p>Teams work to defend their citadel while attempting to destroy the opposing team's structure using foam balls.</p>
                
                <h3>Basic Rules</h3>
                <ul>
                    <li>Each team builds/defends a citadel structure</li>
                    <li>Players throw foam balls to knock down opponent's structure</li>
                    <li>Players can be tagged out by opponents</li>
                    <li>Defensive and offensive strategies required</li>
                    <li>First team to completely destroy opponent's citadel wins</li>
                </ul>
                
                <p><em>Full rules available from activity leaders</em></p>
            `;
            break;
            
        case 'seats':
            content = `
                <h2>⚔️ Seats of the Roundtable</h2>
                <h3>Game Overview</h3>
                <p>A strategic team competition inspired by medieval knights competing for honor and position at the king's roundtable.</p>
                
                <h3>Basic Rules</h3>
                <ul>
                    <li>Teams compete in multiple mini-challenges</li>
                    <li>Each challenge awards points for placement</li>
                    <li>Challenges test different skills (speed, accuracy, teamwork)</li>
                    <li>Team with most points at end claims victory</li>
                </ul>
                
                <p><em>Full rules available from activity leaders</em></p>
            `;
            break;
    }
    
    modalBody.innerHTML = content;
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('game-modal').classList.remove('active');
}

// ============================================
// VERSE TRACKER
// ============================================

function handleVerseSubmit(e) {
    e.preventDefault();
    
    const date = document.getElementById('verse-date').value;
    const count = document.getElementById('verse-count').value;
    const notes = document.getElementById('verse-notes').value;
    
    // In production, this would send to Firebase
    console.log('Verse submission:', { cabin: userData.cabin, date, count, notes });
    
    // Show success message
    const successMsg = document.getElementById('verse-success');
    successMsg.style.display = 'block';
    
    // Reset form
    document.getElementById('verse-form').reset();
    document.getElementById('verse-date').valueAsDate = new Date();
    
    // Hide success message after 3 seconds
    setTimeout(() => {
        successMsg.style.display = 'none';
    }, 3000);
    
    // In production, would also update the history display
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function getCurrentDay() {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[new Date().getDay()];
}

// Update current day on dashboard
document.addEventListener('DOMContentLoaded', () => {
    const dayElement = document.getElementById('current-day');
    if (dayElement) {
        dayElement.textContent = getCurrentDay();
    }
});
