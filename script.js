//getting elements from HTML
const name = document.getElementById('name-js');
let hunger = document.getElementById('hunger-js');
let energy = document.getElementById('energy-js');
let happiness = document.getElementById('happiness-js');
let isAlive = document.getElementById('isAlive-js');

//getting buttons from HTML
const feed = document.getElementById('feed-js');
const play = document.getElementById('play-js');
const sleep = document.getElementById('sleep-js');
const status = document.getElementById('getStatus-js');
const deletePet = document.getElementById('delete-js');

//image
let image = document.getElementById('image-js');

//making variables for my values
let isFirstTime = Number(localStorage.getItem('isFirst')) ?? 0;
let tamagochiName = localStorage.getItem('name') ?? 'None';
let hungerValue = Number(localStorage.getItem('hunger')) ?? 0;
let energyValue = Number(localStorage.getItem('energy')) ?? 100;
let happinessValue = Number(localStorage.getItem('happiness')) ?? 100;
let isAliveValue = localStorage.getItem('isAlive') ??'Yes';
let savedIsAlive = localStorage.getItem('isAliveBoolean');
let isAliveBoolean = savedIsAlive !== null ? savedIsAlive === 'true' : true;
let petTimer;

checkMood();
checkButtons();

//checking if user is first time there
if(isFirstTime < 1) {
    ifNew();
    checkMood();
    checkButtons();
}

//showing values on HTML
showName();
showHunger();
showEnergy();
showHappiness();

intervalForPet();
showIsAlive();
checkIfDead();


//listening to buttons
feed.addEventListener('click', feedPet);
play.addEventListener('click', playWithPet);
sleep.addEventListener('click', sleepPet);
deletePet.addEventListener('click', removePet);




//If player enters for a first time
function ifNew(){
        const setName = prompt('Give a name to your friend', 'Bob');
        if(setName.length>13){
            alert('make name less than 14 letters');
            ifNew();
            return;
        }
        tamagochiName = setName;
        isFirstTime += 1;
        hungerValue = 0;
        energyValue = 100;
        happinessValue = 100;
        isAliveBoolean = true;
        isAliveValue = 'Yes';


        localStorage.setItem ('isFirst', isFirstTime);
        localStorage.setItem ('name', setName);

        checkMood();
        checkButtons();

        storageHunger();
        storageEnergy();
        storageHappiness();
        storageIsAlive();
        storageIsAliveBoolean();
            
        showName();
        showHunger();
        showEnergy();
        showHappiness();
        showIsAlive();
}




//function to feed your pet
function feedPet(){
    if(isAliveBoolean === false){
        alert(`${tamagochiName} is no longer alive`)
        return;
    } else{
        if(hungerValue > 0){
            hungerValue -= 15;
            storageHunger();
            
            if(hungerValue < 0){
                hungerValue = 0;

                storageHunger();
                showHunger();

                alert(`${tamagochiName} is full`);
            }

            if (energyValue > 0){
            energyValue -= 1;

            storageEnergy();

            showEnergy();
            }
            
            if (happinessValue < 100){
            happinessValue += 2;

            storageHappiness();
            showHappiness();
            }

            alertDeath();
            showHunger();

        }else if(hungerValue == 0){
            alert(`${tamagochiName} is full`)
        }
    } 
    checkMood();
    checkButtons();
}

//function to play with pet
function playWithPet(){
    if(isAliveBoolean === false){
        alert(`${tamagochiName} is no longer alive`)
        return;
    } else{
        energyValue -= 5;
        hungerValue += 5;
        happinessValue += 20;
            
        if(happinessValue>100){
            happinessValue = 100;
            storageHappiness(); 
        }

        ifDead();
        alertDeath();

        storageEnergy();
        storageHunger();
        storageHappiness();

        showHappiness();
        showHunger();
        showEnergy();
    }
    checkMood();  
    checkButtons();
}

//function to sleep
function sleepPet(){
    if(isAliveBoolean === false){
        alert(`${tamagochiName} is no longer alive`)
        return;
    } else{
        if(energyValue <= 100){
            if(energyValue == 100){
            alert(`${tamagochiName} don't want to sleep`)
            return;
            }
            energyValue += 20;
            hungerValue += 1;
            happinessValue -= 1;
            if(energyValue>100){
                energyValue = 100;
            }

            storageEnergy();
            storageHunger();
            storageHappiness();

            showEnergy();
            showHunger();
            showHappiness();
        }
        ifDead();
        checkMood();
        checkButtons();
        alertDeath();
    }
}

//function to delete Pet
function removePet(){
    let question = confirm('Do you really want to delete your pet?')
    if(question == true){
        alert(`${tamagochiName} is removed from your life`);
        let question2 = confirm('Do you want to create new pet?')
        if(question2 == true){
            ifNew();
            intervalForPet();
            
        }
    }
}

//function for checking if dead
function checkIfDead(){
    if (isAliveBoolean === true){
        if(ifDead() === true){
            return true;
        }
    }else{
        checkIsAlive();
    }
}
function ifDead(){
    if((hungerValue === 100 || hungerValue > 100) || (energyValue === 0 || energyValue < 0) || (happinessValue === 0 || happinessValue < 0)){
        
        hungerValue = 100;
        energyValue = 0;
        happinessValue = 0;

        isAliveValue = 'No🥀';
        isAliveBoolean = false;

        storageIsAliveBoolean();
        storageHunger();
        storageEnergy();
        storageHappiness();
        storageIsAlive();

        showHunger();
        showEnergy();
        showHappiness();
        showIsAlive();
        
        return true;
    }
}


//function for changing images
function checkMood(){
    if((hungerValue === 100 || hungerValue > 100) || (energyValue === 0 || energyValue < 0) || (happinessValue === 0 || happinessValue < 0)){
        image.innerHTML = `<img src="img/0.png">`
    }else if(hungerValue >= 75 && hungerValue < 100 || energyValue <= 25 && energyValue > 0 || happinessValue <= 25 && happinessValue >0){
        image.innerHTML = `<img src="img/25.webp">`
    }else if(hungerValue >= 50 && hungerValue < 75 || energyValue <= 50 && energyValue > 25 || happinessValue <= 50 && happinessValue >25){
        image.innerHTML = `<img src="img/50.webp">`
    } else if(hungerValue >= 25 && hungerValue < 50 || energyValue <= 75 && energyValue > 50 || happinessValue <= 75 && happinessValue >50){
        image.innerHTML = `<img src="img/75.webp">`
    }else if(hungerValue < 25 || energyValue > 75 || happinessValue > 75){
        image.innerHTML = `<img src="img/100.webp">`
    }
}

//function to check button values
function checkButtons(){
    hunger.classList.remove("stats-black", "stats-red","stats-orange", "stats-blue", "stats");
    if (hungerValue >= 100){
        hunger.classList.add("stats-black")
    } else if (hungerValue >= 75){
        hunger.classList.add("stats-red")
    } else if (hungerValue >= 50 && hungerValue < 75){
        hunger.classList.add("stats-orange")
    } else if(hungerValue >= 25 && hungerValue < 50){
        hunger.classList.add("stats-blue")
    } else if(hungerValue >= 0 && hungerValue < 25){
        hunger.classList.add("stats");
    }

    energy.classList.remove("stats-black", "stats-red","stats-orange", "stats-blue", "stats");
    if (energyValue <= 0){
        energy.classList.add("stats-black")
    } else if (energyValue > 0 && energyValue < 25){
        energy.classList.add("stats-red")
    } else if (energyValue >= 25 && energyValue < 50){
        energy.classList.add("stats-orange")
    } else if(energyValue >= 50 && energyValue < 75){
        energy.classList.add("stats-blue")
    } else if(energyValue >= 75 && energyValue <= 100){
        energy.classList.add("stats");
    }

    happiness.classList.remove("stats-black", "stats-red","stats-orange", "stats-blue", "stats");
    if (happinessValue <= 0){
        happiness.classList.add("stats-black")
    } else if (happinessValue > 0 && happinessValue < 25){
        happiness.classList.add("stats-red")
    } else if (happinessValue >= 25 && happinessValue < 50){
        happiness.classList.add("stats-orange")
    } else if(happinessValue >= 50 && happinessValue < 75){
        happiness.classList.add("stats-blue")
    } else if(happinessValue >= 75 && happinessValue <= 100){
        happiness.classList.add("stats");
    }

    isAlive.classList.remove("stats-black", "stats")
    if(isAliveBoolean === false){
        isAlive.classList.add("stats-black")
    }else {isAlive.classList.add("stats")}
}

//functions to show values on screen
function showName(){
    name.innerHTML = `Name: ${tamagochiName}`;
}
function showHunger(){
    hunger.innerHTML = `Hunger: ${hungerValue}`;
}
function showEnergy(){
    energy.innerHTML = `Energy: ${energyValue}`;
}
function showHappiness(){
    happiness.innerHTML = `Happiness: ${happinessValue}`;
}
function showIsAlive(){
    isAlive.innerHTML = `Alive: ${isAliveValue}`;
}

//function for local storages
function storageHunger(){
    localStorage.setItem('hunger',hungerValue);
}
function storageEnergy(){
    localStorage.setItem('energy',energyValue);
}
function storageHappiness(){
    localStorage.setItem('happiness',happinessValue);
}
function storageIsAlive(){
    localStorage.setItem('isAlive',isAliveValue);
}
function storageIsAliveBoolean(){
    localStorage.setItem("isAliveBoolean", isAliveBoolean)
}

//function to alert about death
function alertDeath(){
    if(hungerValue >= 100){
        alert(`${tamagochiName} died from hunger`);
        isAliveBoolean = false;
        return;
    }
    if(energyValue <= 0){
        alert(`${tamagochiName} died from exhaustion`);
        isAliveBoolean = false;
        return;
    }if(happinessValue <= 0){
        alert(`${tamagochiName} died from depression`);
        isAliveBoolean = false;
        return;
    }
}

//function to check if pet is alive
function checkIsAlive(){
    if(isAliveBoolean === false){
        alert(`${tamagochiName} is no longer alive`);
        return;
    }
}

//make timeset
function intervalForPet(){
    clearInterval(petTimer);
    if(ifDead() === true) {
            clearInterval(petTimer);
            return;
        }
    if(isAliveBoolean == true){
        petTimer = setInterval(function(){
            hungerValue += 1;
            energyValue -=1;
            happinessValue -=1;

            storageHunger();
            storageEnergy();
            storageHappiness();

            showHunger();
            showEnergy();
            showHappiness();

            ifDead();
            checkMood();
            checkButtons();
            alertDeath();

            if (ifDead() === true) {
            clearInterval(petTimer);
            }
        }, 20_000);
        
    }
}
