/* =========================================
   SNAP-TO-STOP ALARM
========================================= */


/* =========================================
   VARIABLES
========================================= */

let alarms =
    JSON.parse(localStorage.getItem("snapAlarms")) || [];

let completed =
    JSON.parse(localStorage.getItem("snapCompleted")) || [];

let currentAlarm = null;

let cameraStream = null;

let alarmSound = null;

let soundEnabled = true;


/* =========================================
   ELEMENTS
========================================= */

const sidebar =
    document.getElementById("sidebar");

const sidebarOverlay =
    document.getElementById("sidebarOverlay");

const menuToggle =
    document.getElementById("menuToggle");

const themeButton =
    document.getElementById("themeButton");

const themeIcon =
    document.getElementById("themeIcon");

const themeText =
    document.getElementById("themeText");

const alarmOverlay =
    document.getElementById("alarmOverlay");

const successOverlay =
    document.getElementById("successOverlay");

const alarmForm =
    document.getElementById("alarmForm");

const alarmList =
    document.getElementById("alarmList");

const activityList =
    document.getElementById("activityList");

const completedList =
    document.getElementById("completedList");

const currentClock =
    document.getElementById("currentClock");

const ringingActivity =
    document.getElementById("ringingActivity");

const targetObject =
    document.getElementById("targetObject");

const targetName =
    document.getElementById("targetName");

const camera =
    document.getElementById("camera");

const canvas =
    document.getElementById("canvas");

const cameraPlaceholder =
    document.getElementById("cameraPlaceholder");

const startCamera =
    document.getElementById("startCamera");

const captureButton =
    document.getElementById("captureButton");

const verificationMessage =
    document.getElementById("verificationMessage");

const closeSuccess =
    document.getElementById("closeSuccess");

const soundToggle =
    document.getElementById("soundToggle");

const darkModeToggle =
    document.getElementById("darkModeToggle");


/* =========================================
   RANDOM OBJECTS
========================================= */

const objects = [

    {
        name: "BOOK",
        emoji: "📕"
    },

    {
        name: "BOTTLE",
        emoji: "🍼"
    },

    {
        name: "PEN",
        emoji: "🖊️"
    },

    {
        name: "PHONE",
        emoji: "📱"
    },

    {
        name: "CLOCK",
        emoji: "⏰"
    },

    {
        name: "CUP",
        emoji: "☕"
    },

    {
        name: "HEADPHONES",
        emoji: "🎧"
    },

    {
        name: "KEY",
        emoji: "🔑"
    },

    {
        name: "BACKPACK",
        emoji: "🎒"
    },

    {
        name: "PENCIL",
        emoji: "✏️"
    }

];


/* =========================================
   CLOCK
========================================= */

function updateClock() {

    const now = new Date();

    let hours =
        String(now.getHours()).padStart(2, "0");

    let minutes =
        String(now.getMinutes()).padStart(2, "0");

    let seconds =
        String(now.getSeconds()).padStart(2, "0");

    currentClock.textContent =
        `${hours}:${minutes}:${seconds}`;
}


setInterval(updateClock, 1000);

updateClock();


/* =========================================
   SIDEBAR
========================================= */

menuToggle.addEventListener("click", () => {

    sidebar.classList.toggle("show");

    sidebarOverlay.classList.toggle("show");

});


sidebarOverlay.addEventListener("click", () => {

    sidebar.classList.remove("show");

    sidebarOverlay.classList.remove("show");

});


/* =========================================
   NAVIGATION
========================================= */

const menuItems =
    document.querySelectorAll(".menu-item");

const topLinks =
    document.querySelectorAll(".top-navigation a");


function showSection(sectionId) {

    const sections =
        document.querySelectorAll(".page-section");

    sections.forEach(section => {

        section.classList.remove(
            "active-section"
        );

    });


    const selected =
        document.getElementById(sectionId);

    if (selected) {

        selected.classList.add(
            "active-section"
        );

    }


    menuItems.forEach(item => {

        item.classList.remove("active");

        if (
            item.dataset.section === sectionId
        ) {

            item.classList.add("active");

        }

    });


    sidebar.classList.remove("show");

    sidebarOverlay.classList.remove("show");


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });


    updateDisplay();

}


menuItems.forEach(item => {

    item.addEventListener("click", event => {

        event.preventDefault();

        const section =
            item.dataset.section;

        showSection(section);

    });

});


topLinks.forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        const section =
            link.getAttribute("href")
                .replace("#", "");

        showSection(section);

    });

});


/* =========================================
   HASH NAVIGATION
========================================= */

function checkHash() {

    const hash =
        window.location.hash.replace("#", "");

    if (hash) {

        const section =
            document.getElementById(hash);

        if (section) {

            showSection(hash);

        }

    }

}


window.addEventListener(
    "hashchange",
    checkHash
);

checkHash();


/* =========================================
   DARK MODE
========================================= */

function updateTheme() {

    const isDark =
        document.body.classList.contains("dark");

    if (isDark) {

        themeIcon.textContent = "☀️";

        themeText.textContent = "Light Mode";

        darkModeToggle.checked = true;

        localStorage.setItem(
            "snapTheme",
            "dark"
        );

    } else {

        themeIcon.textContent = "🌙";

        themeText.textContent = "Dark Mode";

        darkModeToggle.checked = false;

        localStorage.setItem(
            "snapTheme",
            "light"
        );

    }

}


function toggleDarkMode() {

    document.body.classList.toggle("dark");

    updateTheme();

}


themeButton.addEventListener(
    "click",
    toggleDarkMode
);


darkModeToggle.addEventListener(
    "change",
    toggleDarkMode
);


/* LOAD THEME */

if (
    localStorage.getItem("snapTheme")
    === "dark"
) {

    document.body.classList.add("dark");

}

updateTheme();


/* =========================================
   SOUND SETTING
========================================= */

soundToggle.addEventListener(
    "change",
    () => {

        soundEnabled =
            soundToggle.checked;

        localStorage.setItem(
            "snapSound",
            soundEnabled
        );

    }
);


const savedSound =
    localStorage.getItem("snapSound");


if (savedSound !== null) {

    soundEnabled =
        savedSound === "true";

    soundToggle.checked =
        soundEnabled;

}


/* =========================================
   CREATE ALARM
========================================= */

alarmForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const activity =
            document.getElementById(
                "activityName"
            ).value.trim();


        const date =
            document.getElementById(
                "alarmDate"
            ).value;


        const time =
            document.getElementById(
                "alarmTime"
            ).value;


        if (!activity || !date || !time) {

            alert(
                "Please complete all fields."
            );

            return;

        }


        const alarmDate =
            new Date(
                `${date}T${time}:00`
            );


        if (
            alarmDate.getTime()
            <= Date.now()
        ) {

            alert(
                "Please select a future date and time."
            );

            return;

        }


        const alarm = {

            id: Date.now(),

            activity: activity,

            date: date,

            time: time,

            timestamp:
                alarmDate.getTime(),

            completed: false

        };


        alarms.push(alarm);


        saveData();


        alarmForm.reset();


        renderAlarms();

        renderActivities();

        updateStatistics();


        alert(
            "Alarm successfully created! ⏰"
        );


        showSection("alarms");

    }
);


/* =========================================
   SAVE DATA
========================================= */

function saveData() {

    localStorage.setItem(
        "snapAlarms",
        JSON.stringify(alarms)
    );

    localStorage.setItem(
        "snapCompleted",
        JSON.stringify(completed)
    );

}


/* =========================================
   DISPLAY ALARMS
========================================= */

function renderAlarms() {

    if (alarms.length === 0) {

        alarmList.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    ⏰
                </div>

                <h3>
                    No alarms yet
                </h3>

                <p>
                    Create your first alarm.
                </p>

            </div>

        `;

        return;

    }


    const sorted =
        [...alarms].sort(
            (a, b) =>
                a.timestamp - b.timestamp
        );


    alarmList.innerHTML = "";


    sorted.forEach(alarm => {

        const div =
            document.createElement("div");

        div.className =
            "alarm-item";


        div.innerHTML = `

            <div>

                <h3>
                    ${escapeHTML(alarm.activity)}
                </h3>

                <p>
                    📅 ${alarm.date}
                </p>

            </div>


            <div>

                <div class="alarm-time">
                    ${alarm.time}
                </div>

            </div>


            <button
                class="delete-btn"
                onclick="deleteAlarm(${alarm.id})"
            >
                Delete
            </button>

        `;


        alarmList.appendChild(div);

    });

}


/* =========================================
   DELETE ALARM
========================================= */

function deleteAlarm(id) {

    alarms =
        alarms.filter(
            alarm => alarm.id !== id
        );


    saveData();

    renderAlarms();

    renderActivities();

    updateStatistics();

}


window.deleteAlarm =
    deleteAlarm;


/* =========================================
   ACTIVITIES
========================================= */

function renderActivities() {

    if (alarms.length === 0) {

        activityList.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    📚
                </div>

                <h3>
                    No activities yet
                </h3>

                <p>
                    Create an alarm to add an activity.
                </p>

            </div>

        `;

        return;

    }


    activityList.innerHTML = "";


    alarms.forEach(alarm => {

        const div =
            document.createElement("div");

        div.className =
            "alarm-item";


        div.innerHTML = `

            <div>

                <h3>
                    📚 ${escapeHTML(alarm.activity)}
                </h3>

                <p>
                    📅 ${alarm.date}
                    &nbsp; | &nbsp;
                    ⏰ ${alarm.time}
                </p>

            </div>

        `;


        activityList.appendChild(div);

    });

}


/* =========================================
   CHECK ALARMS
========================================= */

setInterval(
    checkAlarms,
    1000
);


function checkAlarms() {

    const now =
        Date.now();


    alarms.forEach(alarm => {

        if (
            !alarm.completed &&
            !alarm.triggered &&
            now >= alarm.timestamp
        ) {

            alarm.triggered = true;

            saveData();

            triggerAlarm(alarm);

        }

    });

}


/* =========================================
   TRIGGER ALARM
========================================= */

function triggerAlarm(alarm) {

    currentAlarm =
        alarm;


    ringingActivity.textContent =
        alarm.activity;


    /* RANDOM OBJECT */

    const randomIndex =
        Math.floor(
            Math.random() * objects.length
        );


    const selectedObject =
        objects[randomIndex];


    currentAlarm.target =
        selectedObject;


    targetObject.textContent =
        selectedObject.emoji;


    targetName.textContent =
        selectedObject.name;


    verificationMessage.textContent =
        `Find a ${selectedObject.name} and capture it with your camera.`;


    alarmOverlay.classList.add("show");


    playAlarmSound();

}


/* =========================================
   ALARM SOUND
========================================= */

function playAlarmSound() {

    if (!soundEnabled) {

        return;

    }


    stopAlarmSound();


    /*
       Use Web Audio API to create
       a loud repeating alarm sound.
    */

    try {

        const AudioContext =
            window.AudioContext ||
            window.webkitAudioContext;


        if (!AudioContext) {

            return;

        }


        const context =
            new AudioContext();


        alarmSound = {

            context:
                context,

            oscillator:
                null,

            interval:
                null

        };


        function beep() {

            const oscillator =
                context.createOscillator();

            const gain =
                context.createGain();


            oscillator.type =
                "square";


            oscillator.frequency.value =
                900;


            gain.gain.value =
                0.25;


            oscillator.connect(gain);

            gain.connect(
                context.destination
            );


            oscillator.start();


            oscillator.stop(
                context.currentTime + 0.25
            );

        }


        beep();


        alarmSound.interval =
            setInterval(
                beep,
                600
            );

    }

    catch (error) {

        console.log(
            "Alarm sound error:",
            error
        );

    }

}


/* =========================================
   STOP ALARM SOUND
========================================= */

function stopAlarmSound() {

    if (!alarmSound) {

        return;

    }


    if (
        alarmSound.interval
    ) {

        clearInterval(
            alarmSound.interval
        );

    }


    try {

        alarmSound.context.close();

    }

    catch (error) {

        console.log(error);

    }


    alarmSound = null;

}


/* =========================================
   CAMERA
========================================= */

startCamera.addEventListener(
    "click",
    openCamera
);


async function openCamera() {

    try {

        cameraStream =
            await navigator.mediaDevices.getUserMedia({

                video: {

                    facingMode: {
                        ideal: "environment"
                    }

                },

                audio: false

            });


        camera.srcObject =
            cameraStream;


        camera.style.display =
            "block";


        cameraPlaceholder.style.display =
            "none";


        captureButton.disabled =
            false;


        startCamera.textContent =
            "📷 Camera Active";


        verificationMessage.textContent =
            "Camera is ready. Show the target object and capture it.";

    }

    catch (error) {

        console.error(error);


        verificationMessage.textContent =
            "Camera permission was denied or the camera is unavailable.";


        alert(
            "Please allow camera permission to use the Snap Challenge."
        );

    }

}


/* =========================================
   CAPTURE OBJECT
========================================= */

captureButton.addEventListener(
    "click",
    captureObject
);


function captureObject() {

    if (!cameraStream) {

        return;

    }


    canvas.width =
        camera.videoWidth;

    canvas.height =
        camera.videoHeight;


    const context =
        canvas.getContext("2d");


    context.drawImage(
        camera,
        0,
        0,
        canvas.width,
        canvas.height
    );


    /*
       DEMO VERIFICATION

       A normal browser cannot determine the
       object in the photo without an AI model.

       Therefore this demo treats the capture
       as successful after the user captures
       the requested object.
    */


    verificationMessage.textContent =
        `✓ ${currentAlarm.target.name} captured!`;


    verificationMessage.style.color =
        "#16a34a";


    setTimeout(
        completeAlarm,
        1000
    );

}


/* =========================================
   COMPLETE ALARM
========================================= */

function completeAlarm() {

    if (!currentAlarm) {

        return;

    }


    stopAlarmSound();


    stopCamera();


    currentAlarm.completed =
        true;


    completed.push({

        ...currentAlarm,

        completedAt:
            new Date().toLocaleString()

    });


    alarms =
        alarms.filter(
            alarm =>
                alarm.id !== currentAlarm.id
        );


    saveData();


    alarmOverlay.classList.remove(
        "show"
    );


    successOverlay.classList.add(
        "show"
    );


    currentAlarm = null;


    renderAlarms();

    renderActivities();

    renderCompleted();

    updateStatistics();

}


/* =========================================
   STOP CAMERA
========================================= */

function stopCamera() {

    if (!cameraStream) {

        return;

    }


    cameraStream
        .getTracks()
        .forEach(
            track => track.stop()
        );


    cameraStream = null;


    camera.srcObject =
        null;


    camera.style.display =
        "none";


    cameraPlaceholder.style.display =
        "flex";


    captureButton.disabled =
        true;


    startCamera.textContent =
        "📷 Open Camera";

}


/* =========================================
   SUCCESS CLOSE
========================================= */

closeSuccess.addEventListener(
    "click",
    () => {

        successOverlay.classList.remove(
            "show"
        );

        showSection("completed");

    }
);


/* =========================================
   COMPLETED
========================================= */

function renderCompleted() {

    if (completed.length === 0) {

        completedList.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    ✅
                </div>

                <h3>
                    Nothing completed yet
                </h3>

                <p>
                    Completed challenges will appear here.
                </p>

            </div>

        `;

        return;

    }


    completedList.innerHTML = "";


    [...completed]
        .reverse()
        .forEach(item => {

            const div =
                document.createElement("div");

            div.className =
                "alarm-item";


            div.innerHTML = `

                <div>

                    <h3>
                        ✅ ${escapeHTML(item.activity)}
                    </h3>

                    <p>
                        Completed:
                        ${item.completedAt}
                    </p>

                </div>

                <div class="alarm-time">
                    ${item.target?.emoji || "📸"}
                </div>

            `;


            completedList.appendChild(div);

        });

}


/* =========================================
   STATISTICS
========================================= */

function updateStatistics() {

    const total =
        alarms.length +
        completed.length;


    const completedCount =
        completed.length;


    const rate =
        total > 0
            ? Math.round(
                (completedCount / total) * 100
            )
            : 0;


    document.getElementById(
        "totalAlarms"
    ).textContent =
        total;


    document.getElementById(
        "totalActivities"
    ).textContent =
        alarms.length;


    document.getElementById(
        "totalCompleted"
    ).textContent =
        completedCount;


    document.getElementById(
        "successRate"
    ).textContent =
        `${rate}%`;


    document.getElementById(
        "statAlarms"
    ).textContent =
        total;


    document.getElementById(
        "statCompleted"
    ).textContent =
        completedCount;


    document.getElementById(
        "statRate"
    ).textContent =
        `${rate}%`;

}


/* =========================================
   PRACTICE CHALLENGE
========================================= */

document.getElementById(
    "practiceChallenge"
).addEventListener(
    "click",
    () => {

        const random =
            objects[
            Math.floor(
                Math.random() *
                objects.length
            )
            ];


        currentAlarm = {

            id: "practice",

            activity:
                "Practice Challenge",

            target:
                random

        };


        ringingActivity.textContent =
            "Practice Challenge";


        targetObject.textContent =
            random.emoji;


        targetName.textContent =
            random.name;


        verificationMessage.textContent =
            `Find a ${random.name} and capture it.`;


        alarmOverlay.classList.add(
            "show"
        );

    }
);


/* =========================================
   CREATE ALARM BUTTONS
========================================= */

document.getElementById(
    "createAlarmBtn"
).addEventListener(
    "click",
    () => {

        showSection("alarms");

        document.getElementById(
            "activityName"
        ).focus();

    }
);


document.getElementById(
    "createAlarmBtn2"
).addEventListener(
    "click",
    () => {

        document.getElementById(
            "activityName"
        ).focus();

    }
);


/* =========================================
   SECURITY
========================================= */

function escapeHTML(value) {

    return value
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


/* =========================================
   UPDATE ALL
========================================= */

function updateDisplay() {

    renderAlarms();

    renderActivities();

    renderCompleted();

    updateStatistics();

}


/* =========================================
   INITIALIZE
========================================= */

updateDisplay();