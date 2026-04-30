let lists = JSON.parse(localStorage.getItem("lists")) || {};
let currentList = "";

// Create list
function createList() {
    let name = document.getElementById("listName").value.trim();
    if (!name) return alert("Enter list name");

    if (!lists[name]) {
        lists[name] = [];
    }

    currentList = name;
    save();
    updateSelector();
    loadList();
}

// Update dropdown
function updateSelector() {
    let s = document.getElementById("listSelector");
    s.innerHTML = "";

    for (let l in lists) {
        s.add(new Option(l, l));
    }

    s.value = currentList;
}
updateSelector();

// Load list
function loadList() {
    currentList = document.getElementById("listSelector").value;
    display();
}

// Add item (NO LIMIT)
function addItem() {
    if (!currentList) return alert("Create/select list first");

    let name = document.getElementById("itemName").value.trim();
    let cost = parseFloat(document.getElementById("itemCost").value) || 0;
    let category = document.getElementById("category").value;

    if (!name) return alert("Enter item name");

    lists[currentList].push({
        name,
        cost,
        category,
        purchased: false
    });

    document.getElementById("itemName").value = "";
    document.getElementById("itemCost").value = "";

    save();
    display();
}

// Display items
function display() {
    let ul = document.getElementById("list");
    ul.innerHTML = "";

    let total = 0;

    lists[currentList]?.forEach((item, i) => {
        let li = document.createElement("li");

        if (item.purchased) li.classList.add("purchased");

        li.innerHTML = `
            <span onclick="toggle(${i})">
                ${item.name} (${item.category}) - ₹${item.cost}
            </span>
            <button onclick="removeItem(${i})">❌</button>
        `;

        ul.appendChild(li);

        if (!item.purchased) total += item.cost;
    });

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}

// Toggle purchased
function toggle(i) {
    lists[currentList][i].purchased =
        !lists[currentList][i].purchased;

    save();
    display();
}

// Remove item
function removeItem(i) {
    lists[currentList].splice(i, 1);
    save();
    display();
}

// Save
function save() {
    localStorage.setItem("lists", JSON.stringify(lists));
}