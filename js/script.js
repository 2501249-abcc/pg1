
let records = [];

const form = document.querySelector("form");
const recordList = document.getElementById("recordList");

const savedData = localStorage.getItem("records");

if (savedData) {
    records = JSON.parse(savedData); 
    displayRecords();               
}


form.addEventListener("submit", function (e) {
    e.preventDefault();

    const dateInput = document.getElementById("daytime").value;
    const placeInput = document.getElementById("place").value;
    const recordInput = document.getElementById("Recordsheet").value;

    if (!dateInput || !placeInput || !recordInput) {
        alert("すべて入力してください");
        return;
    }

    const now = new Date();
    const time =
        now.getHours().toString().padStart(2, "0") +
        ":" +
        now.getMinutes().toString().padStart(2, "0");

    const recordData = {
        date: dateInput,
        time: time,
        place: placeInput,
        text: recordInput
    };

    records.push(recordData);

    console.log(records);

    saveToLocalStorage();

    displayRecords();

    form.reset();
});


function displayRecords() {
    recordList.innerHTML = "";


    const count = document.createElement("p");
    count.textContent = `記録件数：${records.length}`;
    recordList.appendChild(count);

    records.forEach(function (record, index) {
        const item = document.createElement("div");
        item.className = "record-item";

        item.innerHTML = `
            <p class="record-date"><strong>日付</strong><br>
                ${record.date} ${record.time}
            </p>
            <p><strong>場所</strong><br>${record.place}</p>
            <p><strong>良かった点・反省点</strong><br>${record.text}</p>
            <button class="delete-btn">削除</button>
        `;

        item.querySelector(".delete-btn").addEventListener("click", function () {
            records.splice(index, 1);   
            saveToLocalStorage();       
            displayRecords();           
        });

        recordList.appendChild(item);
    });
}

function saveToLocalStorage() {
    localStorage.setItem("records", JSON.stringify(records));
}
