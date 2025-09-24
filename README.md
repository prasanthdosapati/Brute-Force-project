# Brute Force Project

A web-based tool for brute-forcing credentials on popular social media websites. The project features a modern HTML/CSS/JS frontend and a Python backend, with Node.js acting as the API bridge.

## Features
- Select one or more popular social media websites (Facebook, Instagram, Twitter/X, etc.)
- Enter account email, user email, or phone number
- Brute force credentials using a Python script
- Modern, clean, and themeable UI

## Requirements
- Node.js (v14 or newer recommended)
- Python 3.x
- npm (Node.js package manager)

## Setup Instructions

### 1. Clone or Download the Project

```
git clone https://github.com/prasanthdosapati/Brute-Force-project.git
cd Brute-Force-project
```

### 2. Install Node.js Dependencies

```
npm install express
```

### 3. Ensure Python is Installed

Make sure `python` is available in your system PATH and is Python 3.x.

### 4. Project Structure

```
Brute-Force-project/
│
├── index.html         # Main web interface
├── theme.js           # Theme switching logic
├── theme.css          # Theme styles
├── bruteforce.py      # Python brute force script
├── server.js          # Node.js API server
└── README.md          # This file
```

### 5. Start the Node.js Server

```
node server.js
```

### 6. Open the App

Go to [http://localhost:3000](http://localhost:3000) in your browser.

### 7. Usage
- Enter the user email, account email, or phone number.
- Select one or more social media websites.
- Click Submit. The backend will run the Python brute force script for each selected website and display the results.

## Notes
- The brute force logic in `bruteforce.py` is for demonstration only. You must implement real login attempts for each website as needed.
- For production, secure the API and never use brute force tools on accounts you do not own or have permission to test.

## License
This project is for educational purposes only.
