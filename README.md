# Universal Medical ID System

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-brightgreen.svg)

A complete, interactive web application for an AI-enabled Universal Medical ID system with QR code functionality for patient identification and medical information access.

## Features

### Public Access (No Login Required)
- Scan QR codes to access emergency patient information
- Upload QR code images for processing
- View demo patient cards with download options for QR codes

### Doctor Portal (Authenticated Access)
- Secure login with sample credentials
- Full patient profile access with detailed medical information
- Interactive dashboards with medical history, lab reports, prescriptions
- AI-powered health insights and recommendations
- Data visualization with charts and graphs

## Sample Patients

The system includes 5 sample patients with realistic medical data:

1. **John Doe** (P001) - 45y, O+, Penicillin allergy, Diabetic
2. **Sarah Wilson** (P002) - 32y, B-, No allergies, Pregnant
3. **Ahmed Khan** (P003) - 28y, A+, Sulfa allergy, Asthma
4. **Maria Garcia** (P004) - 67y, AB-, Statins allergy, Heart disease
5. **Raj Patel** (P005) - 23y, B+, No allergies, Appendectomy 2024

## Technologies Used

- HTML5, CSS3, JavaScript (ES6+)
- Tailwind CSS for styling
- html5-qrcode library for QR scanning
- Chart.js for data visualization
- Font Awesome for icons
- QRCode.js for QR code generation
- jsQR for QR code decoding

## Prerequisites

- Node.js (v12 or higher)
- npm (v6 or higher)

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/universal-medical-id-system.git
   ```

2. Navigate to the project directory:
   ```bash
   cd universal-medical-id-system
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

1. Start the development server:
   ```bash
   npm start
   ```

2. Open your browser and navigate to `http://localhost:3000`

## QR Code Generation

To generate QR codes for all patients:

1. Run the QR code generation script:
   ```bash
   node generate-qrcodes.js
   ```

2. QR codes will be saved in the `qrcodes_of_patients` folder

## Application Structure

- `index.html` - Main application interface
- `app.js` - Application logic and patient data
- `qr-codes.html` - Page displaying all patient QR codes
- `generate-qrcodes.js` - Script to generate QR codes
- `qrcodes_of_patients/` - Folder containing generated QR codes

## How to Use

### Public Access:
1. Open the application in your browser
2. Click "Upload QR Image" to select a QR code from the `qrcodes_of_patients` folder
3. View emergency patient information

### Doctor Portal:
1. Click on "Doctor Portal" tab
2. Login with sample credentials:
   - Doctor 1: `doctor1` / `pass123`
   - Doctor 2: `doctor2` / `medsecure2025`
3. After login, upload patient QR codes or enter patient ID manually
4. View complete medical profiles with multiple tabs

## Security Features (Simulated)

- Rate limiting on QR scans
- Session management for doctors
- Data encryption simulation
- Audit trail logging

## Responsive Design

The application is fully responsive and works on:
- Mobile devices (optimized for scanning)
- Tablets
- Desktop computers

## Color Scheme

- Primary: #007BFF (blue)
- Success: #28A745 (green)
- Dark theme option available

## Browser Compatibility

Works on all modern browsers that support:
- Camera API (for QR scanning)
- ES6 JavaScript features
- Canvas for image processing
- Local storage for session management

## Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [html5-qrcode](https://github.com/mebjas/html5-qrcode) for QR scanning functionality
- [Chart.js](https://www.chartjs.org/) for data visualization
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Font Awesome](https://fontawesome.com/) for icons
- [QRCode.js](https://github.com/davidshimjs/qrcodejs) for QR code generation
- [jsQR](https://github.com/cozmo/jsQR) for QR code decoding

## Contact

Your Name - [@your_twitter](https://twitter.com/your_twitter) - email@example.com

Project Link: [https://github.com/yourusername/universal-medical-id-system](https://github.com/yourusername/universal-medical-id-system)"# MEDI-ID" 
