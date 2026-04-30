let lists = JSON.parse(localStorage.getItem("lists")) || {};
let currentList = "";

// Create new list
function createList() {
    let name = document.getElementById("listName").value;
    if (!name) return alert("Enter list name");

    lists[name] = [];
    currentList = name;

    saveData();
    updateListSelector();
    loadList();
}

// Update dropdown
function updateListSelector() {
    let selector = document.getElementById("listSelector");
    selector.innerHTML = "";

    for (let list in lists) {
        let option = new Option(list, list);
        selector.add(option);
    }
}
updateListSelector();

// Load selected list
function loadList() {
    let selector = document.getElementById("listSelector");
    currentList = selector.value;
    displayItems();
}

// Add item
function addItem() {
    if (!currentList) return alert("Create/select list first");

    let name = document.getElementById("itemName").value;
    let cost = parseFloat(document.getElementById("itemCost").value) || 0;
    let category = document.getElementById("category").value;

    if (!name) return alert("Enter item name");

    lists[currentList].push({
        name,
        cost,
        category,
        purchased: false
    });

    saveData();
    displayItems();
}

// Display items
function displayItems() {
    let ul = document.getElementById("list");
    ul.innerHTML = "";

    let total = 0;

    lists[currentList]?.forEach((item, index) => {
        let li = document.createElement("li");

        if (item.purchased) li.classList.add("purchased");

        li.innerHTML = `
            <span onclick="togglePurchased(${index})">
                ${item.name} (${item.category}) - ₹${item.cost}
            </span>
            <button onclick="removeItem(${index})">❌</button>
        `;

        ul.appendChild(li);

        if (!item.purchased) total += item.cost;
    });

    document.getElementById("total").innerText = "Total: ₹" + total;
}

// Remove item
function removeItem(index) {
    lists[currentList].splice(index, 1);
    saveData();
    displayItems();
}

// Toggle purchased
function togglePurchased(index) {
    lists[currentList][index].purchased =
        !lists[currentList][index].purchased;

    saveData();
    displayItems();
}

// Sort by category
function sortItems() {
    lists[currentList].sort((a, b) =>
        a.category.localeCompare(b.category)
    );

    saveData();
    displayItems();
}

// Save to localStorage
function saveData() {
    localStorage.setItem("lists", JSON.stringify(lists));
}