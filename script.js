// ================= DATA CONFIGURATION ==================

const studentDatabase = {
    "905004234": "Musa Bockarie Lappia",
    "905005240": "Osman Aamir Kamara",
    "905005437": "Henry Alusine Bangura",
    "905005056": "Kanja Abraham Joe Sesay",
    "905005681": "Solomon Tamba Kamara",
    "905005508": "Michelle Nyakeh Kamanda",
    "905005105": "Hadiatu Rebecca Kawa",
    "905004931": "Mohamed Ibrahim Jalloh",
    "905005181": "Theresa Conteh",
    "905005170": "Salome Koroma",
    "905004222": "Ibrahim Yusif Momoh",
    "905004524": "Mohamed Samba Sesay",
    "905005195": "Sulaiman Turay",
    "905005542": "Hassan A. Kalokoh",
    "905005109": "Samuella Mary Kamara",
    "905004235": "Eyula Mansaray",
    "905005090": "Makiba Hassan",
    "905005490": "Osman Sheriff",
    "905005440": "Mohamed Kamara",
    "905005223": "Alusine Gardie Dumbuya",
    "905005211": "Mariama Marian Turay",
    "905005010": "Haroun Bangura",
    "905004898": "David Mcwilliams",
    "905005123": "Mariama Dalan Bah",
    "905005512": "Zainab Jalloh",
    "905005331": "Emmanuel Titus Bendu",
    "905005085": "Noah Tarawallie",
    "905005332": "David Sheriff",
    "905005260": "Abu Bakarr Sidique Kargbo",
    "905005498": "Isatu Bah"
};

const semesterModules = {
    "1": [
        "French Language", 
        "Civic Education", 
        "Communication Skills", 
        "Programming Logic", 
        "Computer Skills", 
        "Principles of IT"
    ],
    "2": [
        "Software Engineering", 
        "Python Programming", 
        "Hardware Systems", 
        "Data Communication", 
        "Database I", 
        "Comp. Mathematics"
    ],
    "3": [
        "Intro to Comp Systems", 
        "Web Design", 
        "Database 2 (Postgress)", 
        "Programming 2 (OOP)", 
        "Communication & Economy", 
        "Multimedia"
    ]
};

// ================= CORE LOGIC ==================

// 1. Handle Splash Screen (UPDATED TO 10 SECONDS)
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const splash = document.getElementById('splash-screen');
        if(splash) {
            splash.style.opacity = '0';
            setTimeout(() => {
                splash.style.display = 'none';
                const login = document.getElementById('login-card');
                login.classList.remove('hidden');
                login.classList.add('fade-in');
            }, 800);
        }
    }, 10000); // 10000ms = 10 Seconds
});

// 2. Helper: Generate Random Grade
function generateRandomGrade() {
    const grades = ["A", "A-", "B+", "B", "C+", "C", "D", "F"];
    const weights = [0.15, 0.2, 0.2, 0.2, 0.1, 0.1, 0.03, 0.02]; 
    
    let random = Math.random();
    let sum = 0;
    for (let i = 0; i < weights.length; i++) {
        sum += weights[i];
        if (random < sum) return grades[i];
    }
    return "B"; 
}

// 3. Helper: Calculate GPA from grades
function calculateGPA(grades) {
    const points = { "A": 4.0, "A-": 3.67, "B+": 3.33, "B": 3.0, "C+": 2.33, "C": 2.0, "D": 1.0, "F": 0.0 };
    let total = 0;
    grades.forEach(g => total += points[g] || 0);
    return (total / grades.length).toFixed(2);
}

// 4. Main Action: Process Login
function processLogin() {
    const inputID = document.getElementById('studentIdInput').value.trim();
    const inputName = document.getElementById('fullNameInput').value.trim();
    const semester = document.getElementById('semester').value;
    
    if (!inputID || !inputName) {
        alert("Please fill in all fields.");
        return;
    }

    const realName = studentDatabase[inputID];

    if (!realName || realName.toLowerCase() !== inputName.toLowerCase()) {
        alert("Record not found. Please check your Student ID and Name spelling.");
        return;
    }

    if(confirm(`Found record for: ${realName}. \nProceed to view results?`)) {
        generateResultsView(realName, inputID, semester);
    }
}

// 5. View Generation
function generateResultsView(name, id, semester) {
    document.getElementById('login-card').classList.add('hidden');
    const resultCard = document.getElementById('results-card');
    resultCard.classList.remove('hidden');
    resultCard.classList.add('fade-in');

    document.getElementById('display-name').innerText = name;
    document.getElementById('display-id').innerText = `ID: ${id}`;
    document.getElementById('display-sem').innerText = `Semester ${semester} Results`;

    const modules = semesterModules[semester];
    const listContainer = document.getElementById('modules-list');
    listContainer.innerHTML = ''; 

    let earnedGrades = [];

    modules.forEach(module => {
        const grade = generateRandomGrade();
        earnedGrades.push(grade);

        let color = "#fff"; 
        if(grade === 'A' || grade === 'A-') color = "#4ade80"; 
        if(grade === 'B+' || grade === 'B') color = "#60a5fa"; 
        if(grade === 'F') color = "#f87171"; 

        listContainer.innerHTML += `
            <div class="result-row">
                <span style="font-size: 0.95rem;">${module}</span>
                <span class="grade-badge" style="color: ${color}; border: 1px solid ${color};">${grade}</span>
            </div>
        `;
    });

    document.getElementById('gpa-value').innerText = calculateGPA(earnedGrades);
}

// 6. Reset
function resetApp() {
    document.getElementById('results-card').classList.add('hidden');
    document.getElementById('login-card').classList.remove('hidden');
    document.getElementById('studentIdInput').value = '';
    document.getElementById('fullNameInput').value = '';
}