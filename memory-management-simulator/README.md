# Memory Management Simulator

This project implements memory management techniques using React for the frontend and Node.js for the backend. It simulates two memory allocation strategies: **MFT (Multi-Frame Technique)** and **MVT (Multi-Variable Technique)**.

## Project Structure

```
memory-management-simulator
├── backend
│   ├── server.js          # Entry point for the Node.js backend
│   ├── package.json       # Backend dependencies and scripts
│   └── .gitignore         # Files to ignore in Git
├── frontend
│   ├── package.json       # Frontend dependencies and scripts
│   ├── public
│   │   └── index.html     # Main HTML file for the React app
│   └── src
│       ├── App.jsx        # Main component of the React application
│       ├── index.jsx      # Entry point for the React application
│       └── components
│           └── MemorySimulator.jsx # Component for memory simulation UI
├── package.json           # Root configuration file for the project
└── README.md              # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd memory-management-simulator
   ```

2. Install backend dependencies:

   ```
   cd backend
   npm install
   ```

3. Install frontend dependencies:

   ```
   cd ../frontend
   npm install
   ```

### Running the Application

1. Start the backend server:

   ```
   cd backend
   npm start
   ```

   The backend server will run on `http://localhost:5001`.

2. Start the frontend application:

   ```
   cd ../frontend
   npm start
   ```

   The frontend application will run on `http://localhost:3000`.

### Usage

- Open your browser and navigate to `http://localhost:3000`.
- Select the memory management technique (MFT or MVT).
- Input the total memory, block size (for MFT), and process sizes.
- Click on "Run Simulation" to see the results.

### Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

### License

This project is licensed under the MIT License. See the LICENSE file for details.