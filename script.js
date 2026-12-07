
// FIRE INSIDE ME
// Game JavaScript

let player = "";
let score = 0;
let scene = 0;

// Story scenes

const scenes = [

    {
        title: "The Mysterious Night",
        story: "You wake up in an unfamiliar room. It is midnight. Suddenly, you hear a strange sound outside the door. What will you do?",
        choices: [
            {
                text: "Open the door",
                next: 1,
                points: 10
            },
            {
                text: "Look through the window",
                next: 2,
                points: 5
            }
        ]
    },

    {
        title: "The Secret Hallway",
        story: "You enter a dark hallway. You discover an old key lying on the floor. Suddenly, a mysterious light appears.",
        choices: [
            {
                text: "Take the key",
                next: 3,
                points: 10
            },
            {
                text: "Follow the light",
                next: 4,
                points: 5
            }
        ]
    },

    {
        title: "The Hidden Message",
        story: "You look outside and notice a mysterious message written on the wall. It says: FIND THE TRUTH.",
        choices: [
            {
                text: "Search the garden",
                next: 3,
                points: 10
            },
            {
                text: "Return to the room",
                next: 4,
                points: 5
            }
        ]
    },

    {
        title: "The Secret Room",
        story: "You discover a secret room containing an old diary. It reveals that someone has been hiding an important secret.",
        choices: [
            {
                text: "Read the diary",
                next: 5,
                points: 15
            },
            {
                text: "Search for another clue",
                next: 4,
                points: 10
            }
        ]
    },

    {
        title: "The Final Clue",
        story: "You discover a photograph with a hidden message on its back. The mystery is almost solved.",
        choices: [
            {
                text: "Reveal the truth",
                next: 5,
                points: 15
            },
            {
                text: "Investigate further",
                next: 3,
                points: 5
            }
        ]
    },

    {
        title: "Adventure Completed!",
        story: "Congratulations! You discovered the hidden secret. Your adventure is complete.",
        choices: []
    }

];


// Start game

function startGame() {

    const nameInput = document.getElementById("playerName");

    player = nameInput.value.trim();

    if (player === "") {
        alert("Please enter your name!");
        return;
    }

    score = 0;
    scene = 0;

    document.getElementById("welcome").style.display = "none";

    document.getElementById("game").style.display = "block";

    showScene();
}


// Display story

function showScene() {

    const current = scenes[scene];

    document.getElementById("sceneTitle").innerText =
        current.title;

    document.getElementById("story").innerText =
        "Welcome " + player + "! " + current.story;

    document.getElementById("score").innerText = score;

    const choices = document.getElementById("choices");

    choices.innerHTML = "";

    // Check if story is completed

    if (current.choices.length === 0) {

        choices.innerHTML =
            "<h3>Final Score: " + score + "</h3>";

        const restartButton = document.createElement("button");

        restartButton.innerText = "PLAY AGAIN";

        restartButton.onclick = restartGame;

        choices.appendChild(restartButton);

        return;
    }

    // Create choice buttons

    current.choices.forEach(function(choice) {

        const button = document.createElement("button");

        button.innerText = choice.text;

        button.className = "choice";

        button.onclick = function() {

            score += choice.points;

            scene = choice.next;

            showScene();

        };

        choices.appendChild(button);

    });

}


// Restart game

function restartGame() {

    score = 0;
    scene = 0;

    document.getElementById("game").style.display = "none";

    document.getElementById("welcome").style.display = "block";

    document.getElementById("playerName").value = "";

}
