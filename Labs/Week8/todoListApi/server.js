// This is the main file that brings everything together
// Think of it as the restaurant manager who coordinates everything

// Step 1: Import required libraries
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const mongoose = require('mongoose');
const Task = require('./api/models/todoListModel');
const bodyParser = require('body-parser');

// Step 2: Connect to MongoDB Atlas (Cloud Database)
// IMPORTANT: Replace this with YOUR connection string from MongoDB Atlas!
// Make sure to add /Tododb before the ? in the connection string
mongoose.connect('mongodb+srv://nhathuynguyen0394_db_user:<4eygSZuaLcy2ijuS>@cluster0.jrwrm8u.mongodb.net/?appName=Cluster0', {useNewUrlParser: true});// For University MongoDB (when on campus/VPN), use this instead:
// mongoose.connect('mongodb://pm76:pm76@mongodb.tech.dmu.ac.uk:27017/pm76', {useNewUrlParser: true});

// For Local MongoDB (if installed locally), use this:
// mongoose.connect('mongodb://localhost:27017/Tododb', {useNewUrlParser: true});

// Step 3: Set up body-parser
// This helps read data from POST/PUT requests
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Step 4: Import and set up routes
const routes = require('./api/routes/todoListRoutes');
routes(app);

// Step 5: Handle requests to non-existent routes
app.use(function(req, res) {
    res.status(404).send({url: req.originalUrl + ' not found'});
});

// Step 6: Start the server
app.listen(port, function() {
    console.log('todo list RESTful API server started on: ' + port);
});
