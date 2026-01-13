'use strict'

const form = document.querySelector('.form')
const tittleInput = document.querySelector('.location__input')
const transModeInput = document.querySelector('.trans__mode__input')
const purposeInput = document.querySelector('.purpose__input')
const dateInput = document.querySelector('.date__input')

// form.addEventListener('submit', (e)=>{
//     e.preventDefault
//     alert('hi')
// })

class Travel {
  constructor(coords, location, date, transMode, purpose){
    this.coords = coords
    this.location = location;
    this.date = new Date().getFullYear;
this.transMode = transMode;
this.purpose = purpose;
  }
}

const travels = []


if(navigator.geolocation) navigator.geolocation.getCurrentPosition(function(position){
  // get current locatiion
    console.log(position)
    // extract lat and lng of location
    const {latitude, longitude} = position.coords
    console.log(latitude, longitude)
    const coords = [latitude, longitude]

  // set map to current locatiion
    const map = L.map('map').setView(coords, 13);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

//add a maker to current locatiion
    L.marker(coords).addTo(map)
        .bindPopup('I am here')
        .openPopup();
    
        map.on('click', function(e){
          console.log(e.latlng)
          const mapE = e;
          const {lat,lng} = e.latlng;
         const newCoords = [lat, lng]
          console.log(newCoords)

          form.classList.remove('hidden')

          form.addEventListener('submit', (e)=>{
            e.preventDefault()
            if(!dateInput.value || !tittleInput.value || !purposeInput.value || !transModeInput.value) return

          const travel = new Travel(newCoords, tittleInput.value)
              travels.push(travel)
              console.log(travels)

          L.marker(travel.coords).addTo(map)
                        .bindPopup(
                          L.popup({
                            maxWidth: 400,
                            minWidth: 100,
                            autoClose: false,
                            closeOnClick: false,
                            className: 'popup'
                          })
                        ).setPopupContent(`${tittleInput.value}`)
                        .openPopup();
                        
                        form.classList.add('hidden')

                        })

                dateInput.value =''
                tittleInput.value=''
                  purposeInput.value=''
                  transModeInput.value = ''
       
     
        })


}, function(){
alert('Unable to get location')
})




// newTravel.addEventListener('click', ()=>{

// form.style.transform = 'translateY(0%)'
// form.style.opacity = '1'

// })
