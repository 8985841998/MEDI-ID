// Sample patient data
const patients = {
    P001: {
        emergency: {
            name: "John Doe",
            age: 45,
            bloodGroup: "O+",
            allergies: ["Penicillin"],
            emergencyContact: {
                name: "Jane Doe",
                phone: "9876543210"
            },
            conditions: ["Diabetes"]
        },
        full: {
            personalInfo: {
                name: "John Doe",
                dob: "1978-05-15",
                address: "123 Main St, New York, NY 10001",
                insurance: "Blue Cross Blue Shield - Policy #BCBS123456"
            },
            history: [
                { date: "2023-01-15", condition: "Type 2 Diabetes Diagnosis", notes: "Started metformin treatment" },
                { date: "2022-11-03", condition: "Annual Physical", notes: "All vitals normal" },
                { date: "2020-03-12", condition: "Flu Vaccination", notes: "Seasonal flu shot administered" }
            ],
            reports: [
                { date: "2023-12-01", type: "Blood Test", result: "HbA1c: 7.2%", status: "Pending Review" },
                { date: "2023-06-15", type: "ECG", result: "Normal sinus rhythm", status: "Normal" },
                { date: "2022-12-10", type: "Cholesterol Panel", result: "LDL: 145 mg/dL", status: "High" }
            ],
            prescriptions: [
                { medication: "Metformin", dosage: "500mg", frequency: "Twice daily", startDate: "2023-01-15", endDate: "Ongoing" },
                { medication: "Lisinopril", dosage: "10mg", frequency: "Once daily", startDate: "2023-03-20", endDate: "Ongoing" }
            ],
            immunizations: [
                { vaccine: "Influenza", date: "2023-10-15", nextDue: "2024-10-15" },
                { vaccine: "Tetanus", date: "2020-05-20", nextDue: "2030-05-20" }
            ],
            vitals: [
                { date: "2023-12-01", bp: "135/85", hr: 78, temp: 98.6, weight: 185, height: 70 },
                { date: "2023-09-15", bp: "140/88", hr: 82, temp: 98.4, weight: 187, height: 70 },
                { date: "2023-06-10", bp: "138/86", hr: 79, temp: 98.7, weight: 186, height: 70 },
                { date: "2023-03-05", bp: "142/89", hr: 85, temp: 98.5, weight: 188, height: 70 }
            ],
            medications: [
                { name: "Metformin", dosage: "500mg", frequency: "Twice daily", startDate: "2023-01-15", endDate: "Ongoing", adherence: 85 },
                { name: "Lisinopril", dosage: "10mg", frequency: "Once daily", startDate: "2023-03-20", endDate: "Ongoing", adherence: 92 }
            ]
        }
    },
    P002: {
        emergency: {
            name: "Sarah Wilson",
            age: 32,
            bloodGroup: "B-",
            allergies: [],
            emergencyContact: {
                name: "Mike Wilson",
                phone: "9123456789"
            },
            conditions: ["Pregnancy"]
        },
        full: {
            personalInfo: {
                name: "Sarah Wilson",
                dob: "1991-08-22",
                address: "456 Oak Ave, Los Angeles, CA 90210",
                insurance: "Aetna - Policy #AET789012"
            },
            history: [
                { date: "2023-11-10", condition: "First Trimester Checkup", notes: "Prenatal vitamins prescribed" },
                { date: "2023-08-05", condition: "Preconception Counseling", notes: "Folic acid supplementation started" },
                { date: "2023-01-20", condition: "Annual Physical", notes: "All vitals normal" }
            ],
            reports: [
                { date: "2023-11-10", type: "Ultrasound", result: "Fetus development normal", status: "Normal" },
                { date: "2023-10-01", type: "Blood Test", result: "Hemoglobin: 12.5 g/dL", status: "Normal" }
            ],
            prescriptions: [
                { medication: "Prenatal Vitamins", dosage: "1 tablet", frequency: "Once daily", startDate: "2023-08-05", endDate: "2024-05-20" },
                { medication: "Folic Acid", dosage: "400mcg", frequency: "Once daily", startDate: "2023-08-05", endDate: "2024-05-20" }
            ],
            immunizations: [
                { vaccine: "Tdap", date: "2023-07-15", nextDue: "Next pregnancy" },
                { vaccine: "Influenza", date: "2023-10-01", nextDue: "2024-10-01" }
            ],
            vitals: [
                { date: "2023-11-10", bp: "110/70", hr: 72, temp: 98.2, weight: 145, height: 65 },
                { date: "2023-10-01", bp: "108/68", hr: 70, temp: 98.4, weight: 142, height: 65 },
                { date: "2023-08-05", bp: "112/72", hr: 74, temp: 98.3, weight: 138, height: 65 }
            ],
            medications: [
                { name: "Prenatal Vitamins", dosage: "1 tablet", frequency: "Once daily", startDate: "2023-08-05", endDate: "2024-05-20", adherence: 88 },
                { name: "Folic Acid", dosage: "400mcg", frequency: "Once daily", startDate: "2023-08-05", endDate: "2024-05-20", adherence: 90 }
            ]
        }
    },
    P003: {
        emergency: {
            name: "Ahmed Khan",
            age: 28,
            bloodGroup: "A+",
            allergies: ["Sulfa"],
            emergencyContact: {
                name: "Fatima Khan",
                phone: "9988776655"
            },
            conditions: ["Asthma"]
        },
        full: {
            personalInfo: {
                name: "Ahmed Khan",
                dob: "1995-03-10",
                address: "789 Elm St, Chicago, IL 60601",
                insurance: "Cigna - Policy #CGN345678"
            },
            history: [
                { date: "2023-09-18", condition: "Asthma Exacerbation", notes: "Prescribed prednisone course" },
                { date: "2023-04-05", condition: "Annual Physical", notes: "All vitals normal" },
                { date: "2022-02-14", condition: "Sports Physical", notes: "Cleared for athletic participation" }
            ],
            reports: [
                { date: "2023-09-18", type: "Chest X-ray", result: "Clear lungs", status: "Normal" },
                { date: "2023-03-22", type: "Spirometry", result: "FEV1: 85% predicted", status: "Mild reduction" }
            ],
            prescriptions: [
                { medication: "Albuterol Inhaler", dosage: "2 puffs", frequency: "As needed", startDate: "2023-09-18", endDate: "PRN" },
                { medication: "Fluticasone Propionate", dosage: "1 puff", frequency: "Twice daily", startDate: "2023-09-18", endDate: "Ongoing" }
            ],
            immunizations: [
                { vaccine: "Influenza", date: "2023-10-10", nextDue: "2024-10-10" },
                { vaccine: "COVID-19 Booster", date: "2023-01-15", nextDue: "2024-01-15" }
            ],
            vitals: [
                { date: "2023-09-18", bp: "120/75", hr: 76, temp: 98.6, weight: 160, height: 68 },
                { date: "2023-06-12", bp: "118/73", hr: 74, temp: 98.4, weight: 159, height: 68 },
                { date: "2023-03-22", bp: "122/77", hr: 78, temp: 98.7, weight: 161, height: 68 }
            ],
            medications: [
                { name: "Albuterol Inhaler", dosage: "2 puffs", frequency: "As needed", startDate: "2023-09-18", endDate: "PRN", adherence: 75 },
                { name: "Fluticasone Propionate", dosage: "1 puff", frequency: "Twice daily", startDate: "2023-09-18", endDate: "Ongoing", adherence: 82 }
            ]
        }
    },
    P004: {
        emergency: {
            name: "Maria Garcia",
            age: 67,
            bloodGroup: "AB-",
            allergies: ["Statins"],
            emergencyContact: {
                name: "Carlos Garcia",
                phone: "9345678901"
            },
            conditions: ["Heart Disease"]
        },
        full: {
            personalInfo: {
                name: "Maria Garcia",
                dob: "1956-11-30",
                address: "101 Pine Rd, Miami, FL 33101",
                insurance: "United Healthcare - Policy #UHC901234"
            },
            history: [
                { date: "2023-07-22", condition: "Angina Episode", notes: "Hospitalized for 3 days" },
                { date: "2023-02-14", condition: "Cardiac Stress Test", notes: "Mild ischemia detected" },
                { date: "2022-11-08", condition: "Annual Cardiology Visit", notes: "Medication adjustments made" }
            ],
            reports: [
                { date: "2023-07-25", type: "Echocardiogram", result: "Ejection Fraction: 50%", status: "Mildly reduced" },
                { date: "2023-02-14", type: "Stress Test", result: "6 METS achieved", status: "Abnormal" }
            ],
            prescriptions: [
                { medication: "Aspirin", dosage: "81mg", frequency: "Once daily", startDate: "2022-01-10", endDate: "Ongoing" },
                { medication: "Atorvastatin", dosage: "20mg", frequency: "Once daily", startDate: "2022-01-10", endDate: "Discontinued - statin allergy" },
                { medication: "Nitroglycerin", dosage: "0.4mg", frequency: "As needed", startDate: "2023-07-22", endDate: "PRN" }
            ],
            immunizations: [
                { vaccine: "Pneumococcal", date: "2023-03-05", nextDue: "One-time" },
                { vaccine: "Influenza", date: "2023-10-20", nextDue: "2024-10-20" }
            ],
            vitals: [
                { date: "2023-07-25", bp: "145/90", hr: 88, temp: 98.8, weight: 175, height: 63 },
                { date: "2023-05-10", bp: "142/88", hr: 85, temp: 98.6, weight: 176, height: 63 },
                { date: "2023-02-14", bp: "148/92", hr: 90, temp: 98.9, weight: 178, height: 63 }
            ],
            medications: [
                { name: "Aspirin", dosage: "81mg", frequency: "Once daily", startDate: "2022-01-10", endDate: "Ongoing", adherence: 95 },
                { name: "Nitroglycerin", dosage: "0.4mg", frequency: "As needed", startDate: "2023-07-22", endDate: "PRN", adherence: 60 }
            ]
        }
    },
    P005: {
        emergency: {
            name: "Raj Patel",
            age: 23,
            bloodGroup: "B+",
            allergies: [],
            emergencyContact: {
                name: "Priya Patel",
                phone: "9567890123"
            },
            conditions: ["Appendectomy (2024)"]
        },
        full: {
            personalInfo: {
                name: "Raj Patel",
                dob: "2000-07-14",
                address: "202 Maple Ln, San Francisco, CA 94102",
                insurance: "Kaiser Permanente - Policy #KPR567890"
            },
            history: [
                { date: "2024-03-15", condition: "Appendectomy", notes: "Laparoscopic procedure, uncomplicated recovery" },
                { date: "2023-12-05", condition: "Annual Physical", notes: "All vitals normal" },
                { date: "2022-09-18", condition: "Sprained Ankle", notes: "X-ray negative, treated with rest and ibuprofen" }
            ],
            reports: [
                { date: "2024-03-15", type: "Surgical Report", result: "Appendectomy successful", status: "Completed" },
                { date: "2022-09-18", type: "X-ray", result: "No fractures detected", status: "Normal" }
            ],
            prescriptions: [
                { medication: "Ibuprofen", dosage: "400mg", frequency: "Every 6 hours PRN", startDate: "2024-03-15", endDate: "2024-03-22" },
                { medication: "Acetaminophen", dosage: "500mg", frequency: "Every 6 hours PRN", startDate: "2024-03-15", endDate: "2024-03-22" }
            ],
            immunizations: [
                { vaccine: "HPV", date: "2022-05-10", nextDue: "Series complete" },
                { vaccine: "Influenza", date: "2023-11-01", nextDue: "2024-11-01" }
            ],
            vitals: [
                { date: "2024-03-20", bp: "118/75", hr: 72, temp: 98.6, weight: 155, height: 71 },
                { date: "2023-12-05", bp: "120/76", hr: 70, temp: 98.4, weight: 154, height: 71 },
                { date: "2023-09-15", bp: "119/74", hr: 68, temp: 98.5, weight: 153, height: 71 }
            ],
            medications: [
                { name: "Ibuprofen", dosage: "400mg", frequency: "Every 6 hours PRN", startDate: "2024-03-15", endDate: "2024-03-22", adherence: 70 },
                { name: "Acetaminophen", dosage: "500mg", frequency: "Every 6 hours PRN", startDate: "2024-03-15", endDate: "2024-03-22", adherence: 65 }
            ]
        }
    }
};

// DOM Elements
const publicTab = document.getElementById('public-tab');
const doctorTab = document.getElementById('doctor-tab');
const publicView = document.getElementById('public-view');
const doctorView = document.getElementById('doctor-view');
const themeToggle = document.getElementById('theme-toggle');
const scanQrBtn = document.getElementById('scan-qr-btn');
const uploadQrBtn = document.getElementById('upload-qr-btn');
const qrUpload = document.getElementById('qr-upload');
const scannerModal = document.getElementById('scanner-modal');
const closeScanner = document.getElementById('close-scanner');
const readerElement = document.getElementById('reader');
const loadingOverlay = document.getElementById('loading-overlay');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');
const dashboardSection = document.getElementById('dashboard-section');
const loginSection = document.getElementById('login-section');
const scanPatientQr = document.getElementById('scan-patient-qr');
const uploadPatientQr = document.getElementById('upload-patient-qr');
const patientQrUpload = document.getElementById('patient-qr-upload');
const manualPatientId = document.getElementById('manual-patient-id');
const lookupPatient = document.getElementById('lookup-patient');
const patientProfile = document.getElementById('patient-profile');

// State variables
let currentView = 'public';
let isLoggedIn = false;
let html5QrCode = null;
let currentScannerCallback = null;

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Set up event listeners
    setupEventListeners();
    
    // Demo patients rendering removed as per requirements
    
    // Initialize dark mode based on system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
        updateThemeIcon();
    }
}

function setupEventListeners() {
    // Tab switching
    publicTab.addEventListener('click', () => switchView('public'));
    doctorTab.addEventListener('click', () => switchView('doctor'));
    
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Public QR scanning
    scanQrBtn.addEventListener('click', () => openScanner(showEmergencyInfo));
    uploadQrBtn.addEventListener('click', () => qrUpload.click());
    qrUpload.addEventListener('change', handleQrUpload);
    
    // Doctor login/logout
    loginForm.addEventListener('submit', handleLogin);
    logoutBtn.addEventListener('click', handleLogout);
    
    // Doctor patient lookup
    scanPatientQr.addEventListener('click', () => openScanner(showFullPatientInfo));
    uploadPatientQr.addEventListener('click', () => patientQrUpload.click());
    patientQrUpload.addEventListener('change', handlePatientQrUpload);
    lookupPatient.addEventListener('click', () => {
        const patientId = manualPatientId.value.trim();
        if (patientId) {
            showFullPatientInfo(patientId);
        }
    });
    
    // Scanner controls
    closeScanner.addEventListener('click', closeScannerModal);
}

function switchView(view) {
    currentView = view;
    
    if (view === 'public') {
        publicView.classList.add('active');
        doctorView.classList.remove('active');
        publicTab.classList.add('border-primary', 'text-gray-900', 'dark:text-white');
        publicTab.classList.remove('border-transparent', 'text-gray-500', 'dark:text-gray-300');
        doctorTab.classList.remove('border-primary', 'text-gray-900', 'dark:text-white');
        doctorTab.classList.add('border-transparent', 'text-gray-500', 'dark:text-gray-300');
    } else {
        doctorView.classList.add('active');
        publicView.classList.remove('active');
        doctorTab.classList.add('border-primary', 'text-gray-900', 'dark:text-white');
        doctorTab.classList.remove('border-transparent', 'text-gray-500', 'dark:text-gray-300');
        publicTab.classList.remove('border-primary', 'text-gray-900', 'dark:text-white');
        publicTab.classList.add('border-transparent', 'text-gray-500', 'dark:text-gray-300');
    }
}

function toggleTheme() {
    document.documentElement.classList.toggle('dark');
    updateThemeIcon();
}

function updateThemeIcon() {
    const isDark = document.documentElement.classList.contains('dark');
    const icon = themeToggle.querySelector('i');
    icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}

// renderDemoPatients function removed as per requirements

function openScanner(callback) {
    currentScannerCallback = callback;
    scannerModal.classList.remove('hidden');
    
    // Initialize QR scanner
    if (html5QrCode) {
        html5QrCode.clear();
    }
    
    html5QrCode = new Html5Qrcode("reader");
    html5QrCode.start(
        { facingMode: "environment" },
        {
            fps: 10,
            qrbox: { width: 250, height: 250 }
        },
        (decodedText, decodedResult) => {
            // QR code decoded
            console.log(`QR Code decoded: ${decodedText}`);
            closeScannerModal();
            if (currentScannerCallback) {
                currentScannerCallback(decodedText);
            }
        },
        (errorMessage) => {
            // Error scanning
            console.log(`QR Code scan error: ${errorMessage}`);
        }
    ).catch(err => {
        console.error(`Unable to start scanning: ${err}`);
        alert('Camera access denied. Please allow camera access to scan QR codes.');
        closeScannerModal();
    });
}

function closeScannerModal() {
    if (html5QrCode) {
        html5QrCode.stop().then(ignore => {
            html5QrCode.clear();
            html5QrCode = null;
        }).catch(err => {
            console.error('Failed to stop scanner:', err);
        });
    }
    scannerModal.classList.add('hidden');
    currentScannerCallback = null;
}

function handleQrUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    showLoading();
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const imageDataUrl = e.target.result;
        
        // Use jsQR to decode the image
        const image = new Image();
        image.onload = function() {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            canvas.width = image.width;
            canvas.height = image.height;
            ctx.drawImage(image, 0, 0);
            
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            
            try {
                const code = jsQR(imageData.data, imageData.width, imageData.height);
                hideLoading();
                
                if (code) {
                    showEmergencyInfo(code.data);
                } else {
                    alert('No QR code found in the image. Please try another image.');
                }
            } catch (err) {
                hideLoading();
                console.error('Error decoding QR code:', err);
                alert('Error decoding QR code. Please try another image.');
            }
        };
        image.src = imageDataUrl;
    };
    reader.readAsDataURL(file);
}

function handlePatientQrUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    showLoading();
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const imageDataUrl = e.target.result;
        
        // Use jsQR to decode the image
        const image = new Image();
        image.onload = function() {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            canvas.width = image.width;
            canvas.height = image.height;
            ctx.drawImage(image, 0, 0);
            
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            
            try {
                const code = jsQR(imageData.data, imageData.width, imageData.height);
                hideLoading();
                
                if (code) {
                    showFullPatientInfo(code.data);
                } else {
                    alert('No QR code found in the image. Please try another image.');
                }
            } catch (err) {
                hideLoading();
                console.error('Error decoding QR code:', err);
                alert('Error decoding QR code. Please try another image.');
            }
        };
        image.src = imageDataUrl;
    };
    reader.readAsDataURL(file);
}

function showEmergencyInfo(patientId) {
    const patient = patients[patientId];
    if (!patient) {
        alert('Patient not found. Please try another QR code.');
        return;
    }
    
    // Create emergency info modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Emergency Information</h3>
                <button class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 close-modal">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="space-y-4">
                <div class="flex items-center">
                    <div class="bg-gray-200 dark:bg-gray-700 rounded-full w-16 h-16 flex items-center justify-center mr-4">
                        <i class="fas fa-user-injured text-2xl text-gray-600 dark:text-gray-300"></i>
                    </div>
                    <div>
                        <h4 class="text-lg font-semibold text-gray-900 dark:text-white">${patient.emergency.name}</h4>
                        <p class="text-gray-600 dark:text-gray-300">ID: ${patientId}</p>
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-blue-50 dark:bg-blue-900 rounded-lg p-3">
                        <p class="text-sm text-blue-800 dark:text-blue-200">Age</p>
                        <p class="font-semibold text-blue-900 dark:text-white">${patient.emergency.age} years</p>
                    </div>
                    <div class="bg-red-50 dark:bg-red-900 rounded-lg p-3">
                        <p class="text-sm text-red-800 dark:text-red-200">Blood Group</p>
                        <p class="font-semibold text-red-900 dark:text-white">${patient.emergency.bloodGroup}</p>
                    </div>
                </div>
                
                <div class="bg-yellow-50 dark:bg-yellow-900 rounded-lg p-3">
                    <p class="text-sm text-yellow-800 dark:text-yellow-200">Allergies</p>
                    <p class="font-semibold text-yellow-900 dark:text-white">
                        ${patient.emergency.allergies.length > 0 ? patient.emergency.allergies.join(', ') : 'None'}
                    </p>
                </div>
                
                <div class="bg-purple-50 dark:bg-purple-900 rounded-lg p-3">
                    <p class="text-sm text-purple-800 dark:text-purple-200">Critical Conditions</p>
                    <p class="font-semibold text-purple-900 dark:text-white">${patient.emergency.conditions.join(', ')}</p>
                </div>
                
                <div class="bg-green-50 dark:bg-green-900 rounded-lg p-3">
                    <p class="text-sm text-green-800 dark:text-green-200">Emergency Contact</p>
                    <p class="font-semibold text-green-900 dark:text-white">${patient.emergency.emergencyContact.name}</p>
                    <p class="text-green-700 dark:text-green-300">${patient.emergency.emergencyContact.phone}</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listener to close button
    modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function handleLogin(e) {
    e.preventDefault();
    
    const doctorId = document.getElementById('doctor-id').value;
    const password = document.getElementById('password').value;
    
    // Sample credentials
    const validCredentials = {
        'doctor1': 'pass123',
        'doctor2': 'medsecure2025'
    };
    
    if (validCredentials[doctorId] && validCredentials[doctorId] === password) {
        isLoggedIn = true;
        loginSection.classList.add('hidden');
        dashboardSection.classList.remove('hidden');
        alert('Login successful!');
    } else {
        alert('Invalid credentials. Please try again.\n\nSample credentials:\ndoctor1 / pass123\ndoctor2 / medsecure2025');
    }
}

function handleLogout() {
    isLoggedIn = false;
    dashboardSection.classList.add('hidden');
    loginSection.classList.remove('hidden');
    patientProfile.classList.add('hidden');
    patientProfile.innerHTML = '';
    manualPatientId.value = '';
}

function showFullPatientInfo(patientId) {
    const patient = patients[patientId];
    if (!patient) {
        alert('Patient not found. Please try another QR code or ID.');
        return;
    }
    
    patientProfile.classList.remove('hidden');
    patientProfile.dataset.patientId = patientId;  // Store patient ID for chart functions
    patientProfile.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
            <!-- Patient Header -->
            <div class="bg-gradient-to-r from-primary to-blue-600 p-6 text-white">
                <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div class="flex items-center">
                        <div class="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mr-4">
                            <i class="fas fa-user-injured text-2xl"></i>
                        </div>
                        <div>
                            <h2 class="text-2xl font-bold">${patient.full.personalInfo.name}</h2>
                            <p>ID: ${patientId} | Age: ${patient.emergency.age} | Blood: ${patient.emergency.bloodGroup}</p>
                        </div>
                    </div>
                    <div class="mt-4 md:mt-0">
                        <button onclick="downloadQR('${patientId}')" class="bg-white bg-opacity-20 hover:bg-opacity-30 text-white py-2 px-4 rounded flex items-center">
                            <i class="fas fa-download mr-2"></i> Download QR
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- Tabs -->
            <div class="border-b border-gray-200 dark:border-gray-700">
                <nav class="flex overflow-x-auto">
                    <button class="tab-button active text-primary border-b-2 border-primary py-4 px-6 font-medium" data-tab="personal">
                        Personal Info
                    </button>
                    <button class="tab-button text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 py-4 px-6 font-medium" data-tab="history">
                        Medical History
                    </button>
                    <button class="tab-button text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 py-4 px-6 font-medium" data-tab="reports">
                        Lab Reports
                    </button>
                    <button class="tab-button text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 py-4 px-6 font-medium" data-tab="prescriptions">
                        Prescriptions
                    </button>
                    <button class="tab-button text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 py-4 px-6 font-medium" data-tab="allergies">
                        Allergies & Immunizations
                    </button>
                    <button class="tab-button text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 py-4 px-6 font-medium" data-tab="vitals">
                        Vitals & Metrics
                    </button>
                    <button class="tab-button text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 py-4 px-6 font-medium" data-tab="analytics">
                        Analytics & Trends
                    </button>
                    <button class="tab-button text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 py-4 px-6 font-medium" data-tab="ai-insights">
                        AI Insights
                    </button>
                </nav>
            </div>
            
            <!-- Tab Content -->
            <div class="p-6">
                <!-- Personal Info Tab -->
                <div class="tab-content active" id="personal-content">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-5">
                            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Personal Information</h3>
                            <div class="space-y-3">
                                <div>
                                    <p class="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
                                    <p class="font-medium text-gray-900 dark:text-white">${patient.full.personalInfo.name}</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500 dark:text-gray-400">Date of Birth</p>
                                    <p class="font-medium text-gray-900 dark:text-white">${formatDate(patient.full.personalInfo.dob)}</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500 dark:text-gray-400">Address</p>
                                    <p class="font-medium text-gray-900 dark:text-white">${patient.full.personalInfo.address}</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500 dark:text-gray-400">Insurance</p>
                                    <p class="font-medium text-gray-900 dark:text-white">${patient.full.personalInfo.insurance}</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-5">
                            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Emergency Contact</h3>
                            <div class="space-y-3">
                                <div>
                                    <p class="text-sm text-gray-500 dark:text-gray-400">Name</p>
                                    <p class="font-medium text-gray-900 dark:text-white">${patient.emergency.emergencyContact.name}</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                                    <p class="font-medium text-gray-900 dark:text-white">${patient.emergency.emergencyContact.phone}</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500 dark:text-gray-400">Relationship</p>
                                    <p class="font-medium text-gray-900 dark:text-white">Family Member</p>
                                </div>
                            </div>
                            
                            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mt-6 mb-4">Critical Conditions</h3>
                            <div class="flex flex-wrap gap-2">
                                ${patient.emergency.conditions.map(condition => 
                                    `<span class="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100 text-sm font-medium px-2.5 py-0.5 rounded">${condition}</span>`
                                ).join('')}
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Medical History Tab -->
                <div class="tab-content hidden" id="history-content">
                    <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Medical History</h3>
                    <div class="overflow-x-auto">
                        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead class="bg-gray-50 dark:bg-gray-700">
                                <tr>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Condition</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Notes</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                ${patient.full.history.map(entry => `
                                    <tr>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">${formatDate(entry.date)}</td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">${entry.condition}</td>
                                        <td class="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">${entry.notes}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <!-- Lab Reports Tab -->
                <div class="tab-content hidden" id="reports-content">
                    <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Lab Reports & Imaging</h3>
                    <div class="overflow-x-auto">
                        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead class="bg-gray-50 dark:bg-gray-700">
                                <tr>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Test Type</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Result</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                ${patient.full.reports.map(report => `
                                    <tr>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">${formatDate(report.date)}</td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">${report.type}</td>
                                        <td class="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">${report.result}</td>
                                        <td class="px-6 py-4 whitespace-nowrap">
                                            <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                ${report.status === 'Normal' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100' : 
                                                  report.status === 'Pending Review' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100' : 
                                                  'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100'}">
                                                ${report.status}
                                            </span>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                    
                    <div class="mt-8">
                        <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Vitals Trend</h4>
                        <canvas id="vitalsChart" height="100"></canvas>
                    </div>
                </div>
                
                <!-- Prescriptions Tab -->
                <div class="tab-content hidden" id="prescriptions-content">
                    <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Current Prescriptions</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        ${patient.full.prescriptions.map(prescription => `
                            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-5">
                                <div class="flex justify-between items-start">
                                    <h4 class="text-lg font-semibold text-gray-900 dark:text-white">${prescription.medication}</h4>
                                    <span class="bg-primary text-white text-xs font-semibold px-2.5 py-0.5 rounded">
                                        Active
                                    </span>
                                </div>
                                <div class="mt-4 space-y-2">
                                    <div class="flex justify-between">
                                        <span class="text-gray-500 dark:text-gray-400">Dosage:</span>
                                        <span class="font-medium text-gray-900 dark:text-white">${prescription.dosage}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-500 dark:text-gray-400">Frequency:</span>
                                        <span class="font-medium text-gray-900 dark:text-white">${prescription.frequency}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-500 dark:text-gray-400">Start Date:</span>
                                        <span class="font-medium text-gray-900 dark:text-white">${formatDate(prescription.startDate)}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-500 dark:text-gray-400">End Date:</span>
                                        <span class="font-medium text-gray-900 dark:text-white">${prescription.endDate}</span>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="mt-8">
                        <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Medication Timeline</h4>
                        <canvas id="medicationChart" height="100"></canvas>
                    </div>
                </div>
                
                <!-- Vitals & Metrics Tab -->
                <div class="tab-content hidden" id="vitals-content">
                    <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Vital Signs & Health Metrics</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        <div class="bg-blue-50 dark:bg-blue-900 rounded-lg p-4">
                            <p class="text-sm text-blue-800 dark:text-blue-200">Latest BP</p>
                            <p class="text-xl font-bold text-blue-900 dark:text-white">${patient.full.vitals[0]?.bp || 'N/A'}</p>
                            <p class="text-xs text-blue-700 dark:text-blue-300">as of ${patient.full.vitals[0] ? formatDate(patient.full.vitals[0].date) : 'N/A'}</p>
                        </div>
                        <div class="bg-green-50 dark:bg-green-900 rounded-lg p-4">
                            <p class="text-sm text-green-800 dark:text-green-200">Heart Rate</p>
                            <p class="text-xl font-bold text-green-900 dark:text-white">${patient.full.vitals[0]?.hr || 'N/A'} bpm</p>
                            <p class="text-xs text-green-700 dark:text-green-300">as of ${patient.full.vitals[0] ? formatDate(patient.full.vitals[0].date) : 'N/A'}</p>
                        </div>
                        <div class="bg-yellow-50 dark:bg-yellow-900 rounded-lg p-4">
                            <p class="text-sm text-yellow-800 dark:text-yellow-200">Weight</p>
                            <p class="text-xl font-bold text-yellow-900 dark:text-white">${patient.full.vitals[0]?.weight || 'N/A'} lbs</p>
                            <p class="text-xs text-yellow-700 dark:text-yellow-300">as of ${patient.full.vitals[0] ? formatDate(patient.full.vitals[0].date) : 'N/A'}</p>
                        </div>
                        <div class="bg-purple-50 dark:bg-purple-900 rounded-lg p-4">
                            <p class="text-sm text-purple-800 dark:text-purple-200">Height</p>
                            <p class="text-xl font-bold text-purple-900 dark:text-white">${patient.full.vitals[0]?.height || 'N/A'} in</p>
                            <p class="text-xs text-purple-700 dark:text-purple-300">as of ${patient.full.vitals[0] ? formatDate(patient.full.vitals[0].date) : 'N/A'}</p>
                        </div>
                    </div>
                    
                    <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-5 mb-6">
                        <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Vital Signs History</h4>
                        <div class="overflow-x-auto">
                            <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
                                <thead class="bg-gray-100 dark:bg-gray-600">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Blood Pressure</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Heart Rate</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Temperature</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Weight (lbs)</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-600">
                                    ${patient.full.vitals.map(vital => `
                                        <tr>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">${formatDate(vital.date)}</td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">${vital.bp}</td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">${vital.hr} bpm</td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">${vital.temp} °F</td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">${vital.weight}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    
                    <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-5">
                        <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Vital Signs Trend Visualization</h4>
                        <canvas id="detailedVitalsChart" height="150"></canvas>
                    </div>
                </div>
                
                <!-- Allergies & Immunizations Tab -->
                <div class="tab-content hidden" id="allergies-content">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Known Allergies</h3>
                            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-5">
                                ${patient.emergency.allergies.length > 0 ? 
                                    `<div class="flex flex-wrap gap-2">
                                        ${patient.emergency.allergies.map(allergy => 
                                            `<span class="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100 px-3 py-1 rounded-full text-sm font-medium">
                                                ${allergy}
                                            </span>`
                                        ).join('')}
                                    </div>` :
                                    `<p class="text-gray-500 dark:text-gray-400">No known allergies recorded</p>`
                                }
                            </div>
                        </div>
                        
                        <div>
                            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Immunization Record</h3>
                            <div class="overflow-x-auto">
                                <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead class="bg-gray-50 dark:bg-gray-700">
                                        <tr>
                                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Vaccine</th>
                                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date Administered</th>
                                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Next Due</th>
                                        </tr>
                                    </thead>
                                    <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        ${patient.full.immunizations.map(record => `
                                            <tr>
                                                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">${record.vaccine}</td>
                                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">${formatDate(record.date)}</td>
                                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">${record.nextDue}</td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Analytics & Trends Tab -->
                <div class="tab-content hidden" id="analytics-content">
                    <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Health Analytics & Trends</h3>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div class="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 rounded-xl p-5">
                            <div class="flex items-center">
                                <div class="bg-blue-500 rounded-full p-3 mr-4">
                                    <i class="fas fa-heartbeat text-white text-xl"></i>
                                </div>
                                <div>
                                    <p class="text-blue-800 dark:text-blue-200 text-sm">Avg. Blood Pressure</p>
                                    <p class="text-blue-900 dark:text-white text-2xl font-bold">${calculateAverageBP(patient.full.vitals)}</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 rounded-xl p-5">
                            <div class="flex items-center">
                                <div class="bg-green-500 rounded-full p-3 mr-4">
                                    <i class="fas fa-weight-scale text-white text-xl"></i>
                                </div>
                                <div>
                                    <p class="text-green-800 dark:text-green-200 text-sm">Weight Trend</p>
                                    <p class="text-green-900 dark:text-white text-2xl font-bold">${calculateWeightTrend(patient.full.vitals)}</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 rounded-xl p-5">
                            <div class="flex items-center">
                                <div class="bg-purple-500 rounded-full p-3 mr-4">
                                    <i class="fas fa-chart-line text-white text-xl"></i>
                                </div>
                                <div>
                                    <p class="text-purple-800 dark:text-purple-200 text-sm">Health Score</p>
                                    <p class="text-purple-900 dark:text-white text-2xl font-bold">82/100</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-5 mb-6">
                        <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Medication Adherence</h4>
                        <div class="overflow-x-auto">
                            <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
                                <thead class="bg-gray-100 dark:bg-gray-600">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Medication</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Dosage</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Frequency</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Adherence Rate</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-600">
                                    ${patient.full.medications.map(med => `
                                        <tr>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">${med.name}</td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">${med.dosage}</td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">${med.frequency}</td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="flex items-center">
                                                    <div class="w-24 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-2">
                                                        <div class="bg-primary h-2 rounded-full" style="width: ${med.adherence}%"></div>
                                                    </div>
                                                    <span class="text-sm text-gray-700 dark:text-gray-300">${med.adherence}%</span>
                                                </div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                    ${med.adherence >= 80 ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100' : 
                                                      med.adherence >= 60 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100' : 
                                                      'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100'}">
                                                    ${med.adherence >= 80 ? 'Good' : med.adherence >= 60 ? 'Fair' : 'Poor'}
                                                </span>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    
                    <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-5">
                        <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Health Trends Visualization</h4>
                        <canvas id="analyticsChart" height="150"></canvas>
                    </div>
                </div>
                
                <!-- AI Insights Tab -->
                <div class="tab-content hidden" id="ai-insights-content">
                    <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">AI-Powered Health Insights</h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div class="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 rounded-xl p-5">
                            <div class="flex items-center">
                                <div class="bg-blue-500 rounded-full p-3 mr-4">
                                    <i class="fas fa-heartbeat text-white text-xl"></i>
                                </div>
                                <div>
                                    <p class="text-blue-800 dark:text-blue-200 text-sm">Risk Score</p>
                                    <p class="text-blue-900 dark:text-white text-2xl font-bold">72%</p>
                                </div>
                            </div>
                            <div class="mt-4">
                                <div class="w-full bg-blue-200 dark:bg-blue-700 rounded-full h-2">
                                    <div class="bg-blue-600 h-2 rounded-full" style="width: 72%"></div>
                                </div>
                                <p class="text-blue-800 dark:text-blue-200 text-xs mt-2">Moderate risk for cardiovascular events</p>
                            </div>
                        </div>
                        
                        <div class="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 rounded-xl p-5">
                            <div class="flex items-center">
                                <div class="bg-green-500 rounded-full p-3 mr-4">
                                    <i class="fas fa-pills text-white text-xl"></i>
                                </div>
                                <div>
                                    <p class="text-green-800 dark:text-green-200 text-sm">Medication Adherence</p>
                                    <p class="text-green-900 dark:text-white text-2xl font-bold">84%</p>
                                </div>
                            </div>
                            <div class="mt-4">
                                <div class="w-full bg-green-200 dark:bg-green-700 rounded-full h-2">
                                    <div class="bg-green-600 h-2 rounded-full" style="width: 84%"></div>
                                </div>
                                <p class="text-green-800 dark:text-green-200 text-xs mt-2">Above average adherence rate</p>
                            </div>
                        </div>
                        
                        <div class="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 rounded-xl p-5">
                            <div class="flex items-center">
                                <div class="bg-purple-500 rounded-full p-3 mr-4">
                                    <i class="fas fa-stethoscope text-white text-xl"></i>
                                </div>
                                <div>
                                    <p class="text-purple-800 dark:text-purple-200 text-sm">Next Checkup</p>
                                    <p class="text-purple-900 dark:text-white text-2xl font-bold">30 Days</p>
                                </div>
                            </div>
                            <div class="mt-4">
                                <p class="text-purple-800 dark:text-purple-200 text-xs">Recommended: Annual physical examination</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-5">
                        <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-3">AI Recommendations</h4>
                        <ul class="space-y-2">
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-success mt-1 mr-3"></i>
                                <span>Schedule cardiovascular screening within the next 3 months</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-success mt-1 mr-3"></i>
                                <span>Increase physical activity to at least 150 minutes per week</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-exclamation-triangle text-warning mt-1 mr-3"></i>
                                <span>Monitor blood pressure regularly and report any significant changes</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-info-circle text-info mt-1 mr-3"></i>
                                <span>Consider consulting a nutritionist for dietary optimization</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add tab switching functionality
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and content
            document.querySelectorAll('.tab-button').forEach(btn => {
                btn.classList.remove('active', 'text-primary', 'border-b-2', 'border-primary');
                btn.classList.add('text-gray-500', 'dark:text-gray-400', 'hover:text-gray-700', 'dark:hover:text-gray-300');
            });
            
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.add('hidden');
                content.classList.remove('active');
            });
            
            // Add active class to clicked button
            button.classList.add('active', 'text-primary', 'border-b-2', 'border-primary');
            button.classList.remove('text-gray-500', 'dark:text-gray-400', 'hover:text-gray-700', 'dark:hover:text-gray-300');
            
            // Show corresponding content
            const tabId = button.getAttribute('data-tab');
            document.getElementById(`${tabId}-content`).classList.remove('hidden');
            document.getElementById(`${tabId}-content`).classList.add('active');
            
            // Initialize charts if needed
            if (tabId === 'reports') {
                initVitalsChart();
            } else if (tabId === 'prescriptions') {
                initMedicationChart();
            } else if (tabId === 'vitals') {
                initDetailedVitalsChart();
            } else if (tabId === 'analytics') {
                initAnalyticsChart();
            }
        });
    });
    
    // Initialize charts for the first active tab
    initVitalsChart();
    initMedicationChart();
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

function calculateAverageBP(vitals) {
    if (!vitals || vitals.length === 0) return 'N/A';
    
    // Calculate average systolic and diastolic
    let systolicSum = 0;
    let diastolicSum = 0;
    
    vitals.forEach(vital => {
        const [sys, dia] = vital.bp.split('/').map(Number);
        systolicSum += sys;
        diastolicSum += dia;
    });
    
    const avgSys = Math.round(systolicSum / vitals.length);
    const avgDia = Math.round(diastolicSum / vitals.length);
    
    return `${avgSys}/${avgDia} mmHg`;
}

function calculateWeightTrend(vitals) {
    if (!vitals || vitals.length < 2) return 'Insufficient data';
    
    const firstWeight = vitals[vitals.length - 1].weight;
    const lastWeight = vitals[0].weight;
    const diff = lastWeight - firstWeight;
    
    if (diff > 0) return `↑ ${diff} lbs`;
    if (diff < 0) return `↓ ${Math.abs(diff)} lbs`;
    return 'Stable';
}

function initVitalsChart() {
    const ctx = document.getElementById('vitalsChart');
    if (!ctx) return;
    
    // Sample data for demonstration
    const data = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Blood Pressure (mmHg)',
                data: [135, 132, 130, 138, 134, 131],
                borderColor: '#007BFF',
                backgroundColor: 'rgba(0, 123, 255, 0.1)',
                tension: 0.4,
                fill: true
            },
            {
                label: 'Heart Rate (bpm)',
                data: [72, 75, 73, 78, 74, 71],
                borderColor: '#28A745',
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                tension: 0.4,
                fill: true
            }
        ]
    };
    
    new Chart(ctx, {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });
}

function initMedicationChart() {
    const ctx = document.getElementById('medicationChart');
    if (!ctx) return;
    
    // Sample data for demonstration
    const data = {
        labels: ['Metformin', 'Lisinopril', 'Atorvastatin'],
        datasets: [{
            label: 'Adherence %',
            data: [85, 92, 78],
            backgroundColor: [
                'rgba(0, 123, 255, 0.7)',
                'rgba(40, 167, 69, 0.7)',
                'rgba(220, 53, 69, 0.7)'
            ],
            borderColor: [
                'rgba(0, 123, 255, 1)',
                'rgba(40, 167, 69, 1)',
                'rgba(220, 53, 69, 1)'
            ],
            borderWidth: 1
        }]
    };
    
    new Chart(ctx, {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

function initDetailedVitalsChart() {
    const ctx = document.getElementById('detailedVitalsChart');
    if (!ctx) return;
    
    // Get the current patient data
    const patientProfile = document.getElementById('patient-profile');
    if (!patientProfile) return;
    
    const patientId = patientProfile.dataset.patientId;
    const patient = patients[patientId];
    
    if (!patient) return;
    
    // Prepare data for chart
    const dates = patient.full.vitals.map(v => formatDate(v.date));
    const bpSystolic = patient.full.vitals.map(v => parseInt(v.bp.split('/')[0]));
    const bpDiastolic = patient.full.vitals.map(v => parseInt(v.bp.split('/')[1]));
    const heartRate = patient.full.vitals.map(v => v.hr);
    
    const data = {
        labels: dates.reverse(),
        datasets: [
            {
                label: 'Systolic BP',
                data: bpSystolic.reverse(),
                borderColor: '#007BFF',
                backgroundColor: 'rgba(0, 123, 255, 0.1)',
                tension: 0.4,
                fill: true
            },
            {
                label: 'Diastolic BP',
                data: bpDiastolic.reverse(),
                borderColor: '#28A745',
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                tension: 0.4,
                fill: true
            },
            {
                label: 'Heart Rate',
                data: heartRate.reverse(),
                borderColor: '#DC3545',
                backgroundColor: 'rgba(220, 53, 69, 0.1)',
                tension: 0.4,
                fill: true
            }
        ]
    };
    
    new Chart(ctx, {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });
}

function initAnalyticsChart() {
    const ctx = document.getElementById('analyticsChart');
    if (!ctx) return;
    
    // Get the current patient data
    const patientProfile = document.getElementById('patient-profile');
    if (!patientProfile) return;
    
    const patientId = patientProfile.dataset.patientId;
    const patient = patients[patientId];
    
    if (!patient) return;
    
    // Prepare data for chart
    const dates = patient.full.vitals.map(v => formatDate(v.date));
    const weights = patient.full.vitals.map(v => v.weight);
    const bpSystolic = patient.full.vitals.map(v => parseInt(v.bp.split('/')[0]));
    
    const data = {
        labels: dates.reverse(),
        datasets: [
            {
                label: 'Weight (lbs)',
                data: weights.reverse(),
                borderColor: '#007BFF',
                backgroundColor: 'rgba(0, 123, 255, 0.1)',
                tension: 0.4,
                fill: true,
                yAxisID: 'y'
            },
            {
                label: 'Systolic BP',
                data: bpSystolic.reverse(),
                borderColor: '#28A745',
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                tension: 0.4,
                fill: true,
                yAxisID: 'y1'
            }
        ]
    };
    
    new Chart(ctx, {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Weight (lbs)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Blood Pressure (mmHg)'
                    },
                    grid: {
                        drawOnChartArea: false,
                    },
                }
            }
        }
    });
}

function showLoading() {
    loadingOverlay.classList.remove('hidden');
}

function hideLoading() {
    loadingOverlay.classList.add('hidden');
}

function downloadQR(patientId) {
    // Create a temporary container for the QR code
    const tempContainer = document.createElement('div');
    tempContainer.id = 'temp-qr-container';
    tempContainer.style.position = 'absolute';
    tempContainer.style.left = '-9999px';
    document.body.appendChild(tempContainer);
    
    // Generate QR code
    const qrCode = new QRCode(tempContainer, {
        text: patientId,
        width: 300,
        height: 300,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
    
    // Wait a bit for the QR code to be generated
    setTimeout(() => {
        // Get the canvas element
        const canvas = tempContainer.querySelector('canvas');
        if (canvas) {
            // Convert to data URL
            const dataURL = canvas.toDataURL('image/png');
            
            // Create download link
            const link = document.createElement('a');
            link.href = dataURL;
            link.download = `patient-${patientId}-qrcode.png`;
            
            // Trigger download
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
        
        // Clean up
        document.body.removeChild(tempContainer);
    }, 100);
}

// Make functions available globally for inline event handlers
window.downloadQR = downloadQR;