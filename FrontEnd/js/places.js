const placesContainer = document.getElementById("placesContainer")

/* LOAD PLACES FROM STORAGE */

let places = JSON.parse(localStorage.getItem("places"))

if(!places){

places = [

{ id:1, name:"Plaza Divisoria", location:"Cagayan De Oro City", price:2500, image:"https://www.rappler.com/tachyon/2025/06/Cagayan-de-Oro-Plaxa-Divisoria2.jpg", status:"Available" },

{ id:2, name:"Limketkai Center", location:"Cagayan De Oro City", price:1800, image:"https://upload.wikimedia.org/wikipedia/commons/3/39/Limketkai_Mall_NE_side.jpg", status:"Available" },

{ id:3, name:"City Studio Room", location:"Cagayan De Oro City", price:1200, image:"images/place3.jpg", status:"Available" },

{ id:4, name:"SM CDO Downtown Premier Space", location:"Cagayan De Oro City", price:2200, image:"https://upload.wikimedia.org/wikipedia/commons/5/5b/SM_CDO_Downtown_Premier.jpg", status:"Available" },

{ id:5, name:"SM City Uptown Area", location:"Cagayan De Oro City", price:2000, image:"https://upload.wikimedia.org/wikipedia/commons/6/6b/SM_City_Cagayan_de_Oro.jpg", status:"Available" },

{ id:6, name:"Centrio Mall Open Space", location:"Cagayan De Oro City", price:1900, image:"https://upload.wikimedia.org/wikipedia/commons/2/2f/Centrio_Mall_CDO.jpg", status:"Available" },

{ id:7, name:"Gaston Park Area", location:"Cagayan De Oro City", price:1500, image:"https://upload.wikimedia.org/wikipedia/commons/8/89/Gaston_Park_CDO.jpg", status:"Available" },

{ id:8, name:"Macasandig Riverside Spot", location:"Cagayan De Oro City", price:1300, image:"https://images.unsplash.com/photo-1506744038136-46273834b3fb", status:"Available" },

{ id:9, name:"CDO Skatepark Plaza", location:"Cagayan De Oro City", price:1000, image:"https://images.unsplash.com/photo-1517649763962-0c623066013b", status:"Available" },

{ id:10, name:"Uptown Skate Spot", location:"Cagayan De Oro City", price:900, image:"https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf", status:"Available" },

{ id:11, name:"Concrete Flow Skate Park", location:"Cagayan De Oro City", price:1100, image:"https://images.unsplash.com/photo-1492724441997-5dc865305da7", status:"Available" }

]

localStorage.setItem("places", JSON.stringify(places))
}

/* DISPLAY PLACES */

function displayPlaces(list){

let freshPlaces = JSON.parse(localStorage.getItem("places")) || []

placesContainer.innerHTML=""

list.forEach(place=>{

let updatedPlace = freshPlaces.find(p => p.id === place.id) || place

let card=document.createElement("div")
card.classList.add("place-card")

card.innerHTML=`
<img src="${updatedPlace.image}">
<div class="place-info">
<h3>${updatedPlace.name}</h3>
<p class="place-location">${updatedPlace.location}</p>
<p class="place-price">₱${updatedPlace.price} / day</p>

${updatedPlace.status==="Available"
? `<button onclick="bookPlace(${updatedPlace.id})">Rent Now</button>`
: updatedPlace.status==="Pending"
? `<button disabled>Pending</button>`
: updatedPlace.status==="Unavailable"
? `<button disabled>Unavailable</button>`
: `<button disabled>Occupied</button>`}

</div>
`

placesContainer.appendChild(card)

})

}

/* PAYMENT + REQUEST SYSTEM */

let selectedPlaceId = null

function bookPlace(id){

let currentUser = JSON.parse(localStorage.getItem("currentUser"))

if(!currentUser){
alert("Please login first")
return
}

selectedPlaceId = id
document.getElementById("paymentModal").style.display = "flex"
}

function closePayment(){
document.getElementById("paymentModal").style.display = "none"
selectedPlaceId = null
}

function confirmPayment(){

let paymentMethod = document.querySelector('input[name="payment"]:checked')?.value

if(!paymentMethod){
alert("Please select a payment method")
return
}

let bookings = JSON.parse(localStorage.getItem("bookings")) || []
let currentUser = JSON.parse(localStorage.getItem("currentUser"))

let place = places.find(p => p.id === selectedPlaceId)

if(!place){
alert("Place not found")
return
}

if(place.status === "Occupied"){
alert("Already booked")
closePayment()
return
}

/* SET PENDING */
place.status = "Pending"

let booking = {
id: Date.now(),
placeId: place.id,
placeName: place.name,
userEmail: currentUser.email,
date: new Date().toLocaleString(),
status: "Pending",
payment: paymentMethod,
receipt: {
reference: "RCPT-" + Math.floor(Math.random()*1000000),
amount: place.price,
method: paymentMethod
}
}

bookings.push(booking)

localStorage.setItem("bookings", JSON.stringify(bookings))
localStorage.setItem("places", JSON.stringify(places))

displayPlaces(places)

closePayment()

alert("Request sent! Waiting for admin approval.")
}

/* SEARCH */

function searchPlaces(){

let name=document.getElementById("searchName").value.toLowerCase()
let minPrice=document.getElementById("minPrice").value
let maxPrice=document.getElementById("maxPrice").value

let storedPlaces=JSON.parse(localStorage.getItem("places")) || []

let filtered=storedPlaces.filter(place=>{
return (
(place.name.toLowerCase().includes(name) || place.location.toLowerCase().includes(name)) &&
(minPrice==="" || place.price >= parseInt(minPrice)) &&
(maxPrice==="" || place.price <= parseInt(maxPrice))
)
})

displayPlaces(filtered)
}

displayPlaces(places)