const express = require('express');
const app = express();

const hostname = '0.0.0.0';
const port = process.env.PORT || 3000;

app.listen(port, hostname, () => {
	console.log(`Serveur démarré sur http://${hostname}:${port}`);
});

const routes = require("./routes");

app.use("/api", routes);