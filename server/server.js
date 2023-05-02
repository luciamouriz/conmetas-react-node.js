require("dotenv").config({ path: "./config.env" });
const express = require("express");
const mongoose = require("./db/conn");
const app = express()
const http = require('http').createServer(app);

//Añadimos CORS para que el cliente pueda conectarse y hacer peticiones a nuestro servidor
const io = require('socket.io')(http, {
  cors: {
    origin: "http://127.0.0.1:5173",
    methods: ["GET", "POST", "DELETE", "PATCH"]
  }
});

const cors = require("cors");
const gridfs = require("./routes/gridfs")(io);
const useRoutes = require("./routes/goals")(io)
const port = process.env.PORT || 5000;



app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
})

// Parsear el body de las peticiones POST
app.use(cors());
app.use(express.json())
app.use('/', useRoutes) //api/users
app.use('/file', gridfs)


io.on('connection', (socket) => {
  console.log(`Socket ${socket.id} connected`);


  socket.on('disconnect', () => {
    console.log(`Socket ${socket.id} disconnected`);
  });
});



http.listen(port, () => console.log("listen on " + port))


