const express = require('express');
// import express from "express"
const app= express();

const path= require("path")

const http = require("http");

const socketio = require("socket.io");

const server = http.createServer(app);      //http server not socket io server

const io = socketio(server);                //socket server attached to http server

app.set("view engine","ejs");
app.use(express.static(path.join(__dirname, "public")));

// const __dirname= "real time tracker/views";


io.on("connection", function(socket){

    socket.on("send-location",function(data){
        io.emit("receive-location",{id:socket.id, ...data});
        console.log("connecteed");
    });
    
    socket.on("disconnect",function(){
        io.emit("user-disconnect",socket.id)
        console.log("disconnecteed");
    });
})

app.get("/",(req,res)=>{
    res.render("index")
}); 

server.listen(3000,()=>{
    console.log("server is running on port 3000")
});



