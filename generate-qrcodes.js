const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');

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
        }
    }
};

// Create QR codes directory if it doesn't exist
const qrCodesDir = path.join(__dirname, 'qrcodes_of_patients');
if (!fs.existsSync(qrCodesDir)) {
    fs.mkdirSync(qrCodesDir);
}

// Generate QR codes for each patient
async function generateQRCodes() {
    console.log('Generating QR codes for patients...');
    
    for (const [patientId, patientData] of Object.entries(patients)) {
        try {
            // Generate QR code as data URL
            const qrDataUrl = await QRCode.toDataURL(patientId, {
                width: 300,
                height: 300,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#ffffff'
                }
            });
            
            // Extract base64 data
            const base64Data = qrDataUrl.replace(/^data:image\/png;base64,/, "");
            
            // Save to file
            const fileName = `patient_${patientId}_qrcode.png`;
            const filePath = path.join(qrCodesDir, fileName);
            
            fs.writeFileSync(filePath, base64Data, 'base64');
            console.log(`Generated QR code for ${patientData.emergency.name} (${patientId}) - Saved as ${fileName}`);
        } catch (error) {
            console.error(`Error generating QR code for patient ${patientId}:`, error);
        }
    }
    
    console.log('QR code generation complete!');
    console.log(`QR codes saved in: ${qrCodesDir}`);
}

// Run the generation
generateQRCodes();