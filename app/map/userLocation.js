
function initCoords() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(initialize);
  } else {
    showError("Geolocalización no soportada!");
  }
}
  
  
function initialize(position) {
    var lat = position.coords.latitude;
    var lon = position.coords.longitude;
    var acc = position.coords.accuracy;


    var greenIcon = L.icon({
	    iconUrl: 'https://img.icons8.com/color/48/marker--v1.png',
	    iconSize: [25, 25]
	})
    var myLatlng = L.latLng(lat,lon);
    console.log(myLatlng)

    var marker =  L.marker(myLatlng, {icon: greenIcon}).addTo(map);
    var circle = L.circle(myLatlng, 500).addTo(map)
  
     
    map.locate({setView: myLatlng, setZoom: 18});
}



