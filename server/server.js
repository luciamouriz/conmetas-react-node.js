require("dotenv").config({ path: "./config.env" });
const express = require("express");
const mongoose = require("./db/conn");
const cookieParser = require('cookie-parser');
const app = express()
const http = require('http').createServer(app);


//Añadimos CORS para que el cliente pueda conectarse y hacer peticiones a nuestro servidor
const io = require('socket.io')(http, {
  cors: {
    origin: "http://localhost:5173",
    /* origin: "http://www.conmetas.es/", */
    methods: ["GET", "POST", "DELETE", "PATCH"]
  }
});

const cors = require("cors");
const routeGoals = require("./routes/goals")(io)
const routesActivities = require("./routes/activities")(io)
const routesUsers = require("./routes/users")(io)
const routesRRSS = require("./routes/user-links")(io)
const routesPanel = require("./routes/panel")(io)
const routeGridfs = require("./routes/gridfs")(io)
const port = process.env.PORT || 5000;

const corsOptions = {
  origin: 'http://localhost:5173', // Reemplaza con el origen de tu cliente (el dominio de tu sitio web)
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true, // Permite el intercambio de cookies
};



app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
})

app.use(cors(corsOptions))
app.use(cookieParser()) //Para obtener cookies del cliente axios
app.use(express.json())
app.use('/api/', routeGoals)
app.use('/api/', routesActivities)
app.use('/api/', routesRRSS)
app.use('/api/', routesPanel)
app.use('/api/', routesUsers)
app.use('/api/file', routeGridfs)




io.on('connection', (socket) => {
  console.log(`Socket ${socket.id} connected`);


  socket.on('disconnect', () => {
    console.log(`Socket ${socket.id} disconnected`);
  });
});



http.listen(port, () => console.log("listen on " + port))


