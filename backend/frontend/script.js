const apiUrl = "http://127.0.0.1:8000/api/";

function loadAvailableSlots() {
    fetch(apiUrl + "available/")
    .then(response => response.json())
    .then(data => {
        const list = document.getElementById("availableSlots");
        list.innerHTML = "";
        data.forEach(slot => {
            const li = document.createElement("li");
            li.innerHTML = `${slot.time} 
                <button onclick="bookSlot(${slot.id})">Book</button>`;
            list.appendChild(li);
        });
    });
}

function loadBookedSlots() {
    fetch(apiUrl + "booked/")
    .then(response => response.json())
    .then(data => {
        const list = document.getElementById("bookedSlots");
        list.innerHTML = "";
        data.forEach(slot => {
            const li = document.createElement("li");
            li.textContent = slot.time;
            list.appendChild(li);
        });
    });
}

function bookSlot(id) {
    fetch(apiUrl + "book/" + id + "/", {
        method: "POST"
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message);
        loadAvailableSlots();
        loadBookedSlots();
    });
}

loadAvailableSlots();
loadBookedSlots();