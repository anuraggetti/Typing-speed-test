# ⌨️ Typing Speed Test

A web-based Typing Speed Test application developed to measure typing speed and accuracy through timed typing challenges.

The application allows users to test their typing skills with different time durations and view their typing performance.

## 🚀 Features

- **Typing Speed Calculation:** Measures typing speed in Words Per Minute (WPM).
- **Accuracy Calculation:** Calculates typing accuracy based on typing performance.
- **Multiple Test Durations:** Choose between 30-second, 45-second and 60-second tests.
- **Interactive Interface:** Provides a simple interface for practicing typing.
- **Performance Tracking:** Displays typing results after completing a test.
- **Backend Integration:** Uses Node.js and Express.js for backend functionality.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the web application |
| CSS3 | Styling and layout |
| JavaScript | Frontend functionality and typing logic |
| Node.js | Backend runtime environment |
| Express.js | Backend server framework |
| CORS | Cross-Origin Resource Sharing |

## 📁 Project Structure

```text
Typing-speed-test/
│
├── .vscode/
│   └── settings.json
│
├── backend/
│   ├── node_modules/
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
│
├── index.html
├── script.js
├── style.css
└── README.md
```

### Folder and File Description

- **.vscode/** - Contains Visual Studio Code workspace settings.
- **backend/** - Contains the Node.js and Express.js backend.
- **node_modules/** - Contains installed Node.js dependencies.
- **package.json** - Contains backend project information and dependencies.
- **package-lock.json** - Locks the installed dependency versions.
- **server.js** - Backend server implementation.
- **index.html** - Main webpage structure.
- **style.css** - Application styling.
- **script.js** - Typing test logic and frontend interactions.
- **README.md** - Project documentation.

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm (Node Package Manager)
- A modern web browser

### Step 1: Clone the Repository

```bash
git clone https://github.com/anuraggetti/Typing-speed-test.git
```

### Step 2: Navigate to the Project Folder

```bash
cd Typing-speed-test
```

### Step 3: Navigate to the Backend Folder

```bash
cd backend
```

### Step 4: Install Dependencies

```bash
npm install
```

This installs the dependencies specified in `package.json`.

### Step 5: Start the Backend Server

```bash
node server.js
```

The Express server will start using the configuration defined in `server.js`.

### Step 6: Run the Frontend

Open the `index.html` file in your web browser.

If the frontend communicates with the backend, keep the backend server running while using the application.

## 💻 How to Use

1. Open the Typing Speed Test application.
2. Select your preferred test duration: 30, 45 or 60 seconds.
3. Start the typing test.
4. Type the displayed text as accurately and quickly as possible.
5. Complete the test before the timer ends.
6. View your typing speed and accuracy results.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Frontend development using HTML, CSS and JavaScript.
- Backend development using Node.js and Express.js.
- Implementing typing speed and accuracy calculations.
- Understanding frontend and backend integration.
- Working with npm packages and Node.js dependencies.

## 👨‍💻 Author

**Anurag Getti**

GitHub: [anuraggetti](https://github.com/anuraggetti)

---

⭐ If you find this project interesting, feel free to explore the repository!
