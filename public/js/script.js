const socket= io();

if(navigator.geolocation){
    navigator.geolocation.watchPosition((position)=>{
        const {latitude,longitude} = position.coords;
        socket.emit("send-location", {latitude,longitude});
    },
    (error)=>{
        console.error(error)
    },
    {
        enableHighAccuracy: true,
        timeout:2000 , 
        maximumAge: 0      //no cacheing

    })
}

const map =L.map("map").setView([0,0],16);  // asking for current location. set the view of the map with long and lat and zoom view =10 

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
    attribution:"tracker BY Bhupesh"
}).addTo(map);

const markers = { };

socket.on("receive-location",(data)=>{
    const {id, latitude,longitude}= data
    map.setView([latitude,longitude],16)
    if(markers[id]){
        markers[id].setLatLng([latitude,longitude])
    }else{
        markers[id]= L.marker([latitude,longitude]).addTo(map);
    }
})

socket.on("user-disconnect",(id)=>{
    if(markers[id]){
        map.removeLayer(markers[id]);
        delete markers[id];
    }
})
