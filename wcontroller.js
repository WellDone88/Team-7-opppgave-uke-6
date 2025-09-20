
     function fillBar() {
        if (progress < 100) {
        progress++;
        document.getElementById("ometer").style.width = progress + "%";
        }
    }

    function upDown(){
        if(thumpUpOrDown === 'Tommel opp👍') {
            thumpUpOrDown = 'Tommel ned 👎';
        } else { thumpUpOrDown = 'Tommel opp👍';

        } 
         document.getElementById('thumbUpDown').innerHTML = thumpUpOrDown
    }

    function startFriendQuest(){
      let randomIndex = Math.floor(Math.random() * greetings.length);
      correctGreeting = greetings [randomIndex];

      document.getElementById("greetQuestion").innerHTML =
       'you run into/over a friend, how would you like to greet them?';
        
       
       let htmlButtons = "";
        for (let i = 0; i< greetings.length; i++){
        htmlButtons += /*HTML*/ 
        `<button onclick="selectGreeting('${greetings[i]}')">${greetings[i]}</button>`;
      }
      document.getElementById('buttons').innerHTML = htmlButtons;
    }

     function selectGreeting(selected){
      if (selected == correctGreeting){
        alert('Tommel opp👍')
        coolnes = progress + 5;
      }
      else {
        alert('Tommel ned👎')
        coolness - 5;

      }
    }


setInterval(fillBar, 5000); // øker 1% hvert 100ms

function SteroCoolnes() {
    if (progress < 100);
    progress = progress + 10;
    document.getElementById("ometer").style.width = progress + "%";
}

function SpikesDmg() {
    if (progress < 100);
    progress = progress - 10;
    document.getElementById("ometer").style.width = progress + "%";
}

function SpoilerCool() {
    if (progress < 100);
    progress = progress + 10;
    document.getElementById("ometer").style.width = progress + "%";
}

function KnustRute() {
    if (progress < 100);
    progress = progress - 10;
    document.getElementById("ometer").style.width = progress + "%";

}

// Functions for creating button
// Updates html variable with two buttons inside moveCarButtons[]
// Then calls updateview
// Then makes holdButtonInterval
function createButton() {
    let html = '';
    for (let i = 0; i < moveCarButtons.length; i ++) {
        let direction = moveCarButtons[i];
        html += /*HTML*/
        `<button class="moveCarButton" id="holdButton${direction}"></button>`;
    }
    console.log(html);
    return html;
}

// Function to apply hold function to left/right buttons
function test() {
    let holdButtons = []
    for (let i = 0; i < moveCarButtons.length; i++) {
        let direction = moveCarButtons[i];
        holdButtons[i] = document.getElementById(`holdButton${direction}`);
        let button = holdButtons[i];

        // function that uses event listeners to check if a button is being held, released or left
        holdButtonInterval(button, direction);
    }

    console.log(holdButtons);
}

// button Interval function
function holdButtonInterval(heldButton, directionButton) {
    let heldButtonInterval = null;
    heldButton.addEventListener('mousedown', () => {
                heldButtonInterval = setInterval(() => {
                    console.log(`button ${directionButton} is being held!`)
                }, 50);
            });
            
            heldButton.addEventListener('mouseup', () => {
                clearInterval(heldButtonInterval);
                console.log(`Button ${directionButton} was released!`)
            });

            heldButton.addEventListener('mouseleave', () => {
                clearInterval(heldButtonInterval);
                console.log(`Button ${directionButton} was left!`)
            });
}