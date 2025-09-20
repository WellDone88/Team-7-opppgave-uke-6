
function updateView(){
    document.getElementById('app').innerHTML = /*HTML*/ `


    <div><img class="BakgrunnsDiv" src="veiDiscord.jpg"></div>

    <!-- bar -->
    <div style="width: 300px; height: 20px; border: 2px solid black; background: #222;">
        <div id="ometer" style="height: 100%; width: 10%; background: goldenrod"></div>
    </div>
    

    <!-- stereo -->
    <div onclick="SteroCoolnes()"><img class="steroCool" src="Stereo.png"></div>

    <!-- spiker -->

    <div onclick="SpikesDmg()"><img class="spikes" src="Spikermatte.png"></div>

    <!-- spoiler -->

    <div onclick="SpoilerCool()"><img class="Spoiler" src="Spoiler_Bil.png"></div>

    <!-- Knust rute -->

    <div onclick="KnustRute()"><img class="rute" src="Knust_rute.png"></div>
    

    <!-- Benedicte -->
    <div id="thumbUpDown"></div><br>
    <button onclick="upDown()">Kompis</button><br>

    <!-- Nada -->
    <button onclick="startFriendQuest()">Greet BFF</button>

    <p id="greetQuestion" class="GreetMeFfs"></p>
    <div id="buttons" class="GreetMeFfsButton"></div>
    <p id="result" class="GreetMeFfs"></p>
`
}

updateView()
