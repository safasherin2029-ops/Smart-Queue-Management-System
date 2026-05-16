let queue = [];
let queueNumber = 1;

function addPatient() {
    let name = document.getElementById("patientName").value;

    if (name === "") {
        alert("Please enter patient name");
        return;
    }

    let patient = {
        number: queueNumber,
        name: name
    };

    queue.push(patient);

    alert("Registration Successful!\nQueue Number: " + queueNumber);

    queueNumber++;
    document.getElementById("patientName").value = "";

    updateQueue();
}

function updateQueue() {
    let queueList = document.getElementById("queueList");
    queueList.innerHTML = "";

    queue.forEach(patient => {
        let li = document.createElement("li");
        li.textContent = "Token " + patient.number + " - " + patient.name;
        queueList.appendChild(li);
    });

    let waitingTime = queue.length * 5;
    document.getElementById("waitingTime").textContent = waitingTime;
}

function servePatient() {
    if (queue.length === 0) {
        alert("No patients in queue");
        document.getElementById("currentPatient").textContent = "None";
        return;
    }

    let served = queue.shift();

    document.getElementById("currentPatient").textContent =
        "Token " + served.number + " - " + served.name;

    updateQueue();
}