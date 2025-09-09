const express = require('express');
const apiRoutes = require('./api/routes.js');

const application = express();

application.use(express.json());

application.get('/health', (req, res) => {
	res.status(200).json({ status: 'ok', timestamp: new Date() });
});

application.use('/api', apiRoutes);

module.exports = application;
