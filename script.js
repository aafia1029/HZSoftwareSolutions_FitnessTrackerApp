let activities = JSON.parse(localStorage.getItem("activities")) || [];

function displayActivities() {
    const list = document.getElementById("activityList");
    list.innerHTML = "";

    activities.forEach((item, index) => {
        list.innerHTML += `
            <li>
                ${item.activity} - ${item.calories} cal
                <button onclick="deleteActivity(${index})">X</button>
            </li>
        `;
    });
}

function addActivity() {
    const activity = document.getElementById("activity").value;
    const calories = document.getElementById("calories").value;

    if (activity === "" || calories === "") {
        alert("Please fill all fields");
        return;
    }

    activities.push({ activity, calories });
    localStorage.setItem("activities", JSON.stringify(activities));

    document.getElementById("activity").value = "";
    document.getElementById("calories").value = "";

    displayActivities();
}

function deleteActivity(index) {
    activities.splice(index, 1);
    localStorage.setItem("activities", JSON.stringify(activities));
    displayActivities();
}

displayActivities();