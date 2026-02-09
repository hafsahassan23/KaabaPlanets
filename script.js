const planetData = {
      mercury:{
      name:"Mercury",
      image:"img/Mercury.jpg",
      desription:"Mercury is the smallest planet in our Solar System and the closest to the Sun. It orbits the Sun every 88 Earth days and has no moons.",
      facts: [
            "Closest planet to the Sun",
            "Smallest of all eight planets",
            "No moons",
            "Surface temperatures range from 180°C to 430°C"
      ]
},
venus:{
      name:"Venus",
      image:"img/Venus.jpg",
      desription:"Venus is the second planet from the Sun and is similar in size to Earth. It has a thick toxic atmosphere and is the hottest planet in our Solar System.",
      facts: [
            "Second planet from the Sun",
            "Similar size to Earth",
            "Hottest planet due to greenhouse effect",
      ]
},
earth:{
      name:"Earth",
      image:"img/eath.jpg",
      desription:"Earth is the third planet from the Sun and the only known planet to support life. It has one moon and a protective atmosphere.",
      facts: [
            "Only planet known with life",
            "Has one natural moon",
            "70% of surface is covered by water",
            "Atmosphere protects from harmful radiation"
      ]
},
mars:{
      name:"Mars",
      image:"img/mars.jpg",
      desription:"Mars is the fourth planet and known as the Red Planet due to iron oxide on its surface. It has two small moons: Phobos and Deimos.",
      facts: [
            "Fourth planet from the Sun",
            "Known as Red Planet",
            "Has two moons: Phobos & Deimos",
            "Has the tallest volcano in the Solar System"
      ]
},

jupiter:{
      name:"Jupiter",
      image:"img/Jupiter.jpg",
      desription:"Jupiter is the largest planet in our Solar System. It is a gas giant with a Great Red Spot storm and dozens of moons.",
      facts: [
            "Largest planet in Solar System",
            "Gas giant with hydrogen & helium",
            "Famous Great Red Spot storm",
            "Has over 90 known moons"
      ]
},

}

//Create a function that builds html and css for planet using DOM.

{/* 
      
      <div class="planet-content">

      <img src="/img/logo.png" 
      alt="jupiter" 
      class="planet-image"

      />

      <div class="planet-details">
            <h2>Jupiter</h2>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Excepturi dicta similique voluptatibus nostrum qui nihil libero molestias eius praesentium deserunt!</p>
      </div>

</div> 


*/}

//get the parent element to connect to the function below

const planetInfo = document.querySelector("#planetInfo")
const planetNav = document.querySelector("#planetNav")


function displayPlanet(planetName) {

      const currentPlanet = planetData[planetName]

      planetInfo.innerHTML = "";

      const planetContent = document.createElement("div")
      planetContent.className = "planet-content"

      const planetImage = document.createElement("img")
      planetImage.src = currentPlanet.image 
      planetImage.alt = currentPlanet.name
      planetImage.className = "planet-image"

      const planetDetails = document.createElement("div")
      planetDetails.className = "planet-details"

      const planetTitle = document.createElement("h2")
      planetTitle.textContent = currentPlanet.name;

      const planetDesc = document.createElement("p")
      planetDesc.textContent = currentPlanet.desription;

      planetContent.appendChild(planetImage)
      planetContent.appendChild(planetDetails)

      planetDetails.appendChild(planetTitle)
      planetDetails.appendChild(planetDesc)

      planetInfo.appendChild(planetContent)
}


// console.log(displayPlanet("jupiter"))

//Create a function that handles the click event

function handlePlanetClick (event) {

      //if whatever you clicked doesn't have the class name "plane-button", don't do anything
      const button = event.target 
      if(!button.classList.contains("planet-button")) return 

      // remove active class from all button
      document.querySelectorAll(".planet-button").forEach(btn => {
      btn.classList.remove("active")
})


      //adds active class to the clicked button ONLY
      button.classList.add("active")

      //now get the planet name and call the displayPlanet function

      const planetName = button.dataset.planet 
      displayPlanet(planetName)
}

// we need to get click event, using addEventListener

planetNav.addEventListener("click", handlePlanetClick)