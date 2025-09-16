// Import the express module
const express = require('express');
const app = express();
const path = require('path');
const PORT = process.env.PORT || 3000;

// This line is crucial: it tells Express to serve static files from the root of your project
// It allows the browser to access files like index.html, your CSS, and your js folder
app.use(express.static(path.join(__dirname, '/')));

// Start the server and listen on the defined port
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});