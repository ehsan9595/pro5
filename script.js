
const getBtn = document.getElementById("getBtn");
const postBtn = document.getElementById("postBtn");
const patchBtn = document.getElementById("patchBtn");
const putBtn = document.getElementById("putBtn");
const deleteBtn = document.getElementById("deleteBtn");

const goods = document.getElementById("goods");
const route = document.getElementById("route");
const loadId = document.getElementById("loadId");
const status = document.getElementById("status");

const loadList = document.getElementById("loadList");
const message = document.getElementById("message");


async function getLoads() {

    let response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    );

    let data = await response.json();

    loadList.textContent = "";

    for (let i = 0; i < data.length; i++) {

        loadList.textContent +=
            data[i].id + " - " + data[i].title + "\n";

    }
}


async function createLoad() {

    let goodsName = goods.value;
    let loadRoute = route.value;

    let newLoad = {
        title: goodsName,
        body: loadRoute
    };

    let response = await fetch(
        "https://jsonplaceholder.typicode.com/posts", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(newLoad)

    });

    let data = await response.json();

    if (response.ok) {

        message.textContent = "بار با موفقیت ثبت شد";

    } else {

        message.textContent = "خطا در ثبت بار";

    }
}



async function updateLoad() {

    let id = loadId.value;
    let newStatus = status.value;

    let updatedLoad = {
        status: newStatus
    };

    let response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`, {

        method: "PATCH",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(updatedLoad)

    });

    let data = await response.json();

    if (response.ok) {

        message.textContent = "وضعیت بار تغییر کرد";

    } else {

        message.textContent = "خطا در تغییر وضعیت بار";

    }
}


async function editLoad() {

    let id = loadId.value;
    let goodsName = goods.value;
    let loadRoute = route.value;
    let newStatus = status.value;

    let editedLoad = {
        title: goodsName,
        body: loadRoute,
        status: newStatus
    };

    let response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(editedLoad)

    });

    let data = await response.json();

    if (response.ok) {

        message.textContent = "اطلاعات بار ویرایش شد";

    } else {

        message.textContent = "خطا در ویرایش بار";

    }
}

async function deleteLoad() {

    let id = loadId.value;

    let response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`, {

        method: "DELETE"

    });

    if (response.ok) {

        message.textContent = "بار با موفقیت حذف شد";

    } else {

        message.textContent = "خطا در حذف بار";

    }
}


getBtn.addEventListener("click", getLoads);

postBtn.addEventListener("click", createLoad);

patchBtn.addEventListener("click", updateLoad);

putBtn.addEventListener("click", editLoad);

deleteBtn.addEventListener("click", deleteLoad);
