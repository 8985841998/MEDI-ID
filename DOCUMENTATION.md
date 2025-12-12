# Universal Medical ID System - Documentation

## Table of Contents
1. [Overview](#overview)
2. [System Architecture](#system-architecture)
3. [Installation Guide](#installation-guide)
4. [User Guide](#user-guide)
5. [Technical Implementation](#technical-implementation)
6. [API Reference](#api-reference)
7. [Troubleshooting](#troubleshooting)
8. [FAQ](#faq)

## Overview

The Universal Medical ID System is a web-based application designed to provide instant access to critical medical information through QR codes. The system has two main access points:

1. **Public Access**: For emergency situations where anyone can scan a patient's QR code to view essential medical information
2. **Doctor Portal**: For healthcare professionals to access complete patient profiles after authentication

## System Architecture

```
Universal Medical ID System
├── Frontend (Client-Side)
│   ├── HTML5/CSS3/Tailwind CSS
│   ├── JavaScript (Vanilla JS)
│   ├── Libraries:
│   │   ├── html5-qrcode (QR Scanning)
│   │   ├── Chart.js (Data Visualization)
│   │   ├── QRCode.js (QR Generation)
│   │   └── jsQR (QR Decoding)
│   └── Data Storage (localStorage/sessionStorage)
├── Data Layer
│   └── Client-Side JSON Objects
└── File System
    └── qrcodes_of_patients/ (Generated QR Codes)
```

## Installation Guide

### Prerequisites
- Node.js (v12 or higher)
- npm (v6 or higher)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Setup Instructions

1. Clone or download the repository:
   ```
   git clone https://github.com/yourusername/universal-medical-id-system.git
   ```

2. Navigate to the project directory:
   ```
   cd universal-medical-id-system
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

5. Open your browser and navigate to the URL shown in the terminal (typically http://localhost:3000 or similar)
