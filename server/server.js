require("dotenv").config({ path: "./config.env" });
const express = require("express");
const mongoose = require("./db/conn");
const app = express()
const http = require('http').createServer(app);

//Añadimos CORS para que el cliente pueda conectarse y hacer peticiones a nuestro servidor
const io = require('socket.io')(http, {
  cors: {
    origin: "http://localhost:5173",
   /*  origin: "http://www.conmetas.es/", */
    methods: ["GET", "POST", "DELETE", "PATCH"]
  }
});

const cors = require("cors");
const routeGoals = require("./routes/goals")(io)
const routesActivities = require("./routes/activities")(io)
const routesUsers = require("./routes/users")(io)
const routesRRSS = require("./routes/user-links")(io)
const routesPics = require("./routes/pics")(io)
const routesPanel = require("./routes/panel")(io)
const routeGridfs = require("./routes/gridfs")(io)
const port = process.env.PORT || 5000;



app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
})

// Parsear el body de las peticiones POST
app.use(cors());
app.use(express.json())
app.use('/api/', routeGoals)
app.use('/api/', routesActivities)
app.use('/api/', routesRRSS)
app.use('/api/', routesPanel)
app.use('/api/', routesPics)
app.use('/api/', routesUsers)
app.use('/api/file', routeGridfs)


io.on('connection', (socket) => {
  console.log(`Socket ${socket.id} connected`);


  socket.on('disconnect', () => {
    console.log(`Socket ${socket.id} disconnected`);
  });
});



http.listen(port, () => console.log("listen on " + port))


