var bookmarkNameInput = document.getElementById("bookmarkName");
var bookmarkURLInput = document.getElementById("bookmarkURL");
var addBtn = document.getElementById("addBtn");
var bookmarksTable = document.getElementById("bookmarksTable");
var bookmarksList = [];

if (localStorage.getItem("bookmarks") !== null) {
  bookmarksList = JSON.parse(localStorage.getItem("bookmarks"));
  displayBookmarks();
}


bookmarkNameInput.addEventListener("input", function () {
  validateLive(bookmarkNameInput, /^[A-Za-z0-9 ]{3,}$/);
});

bookmarkURLInput.addEventListener("input", function () {
  validateLive(bookmarkURLInput, /^(https?:\/\/)?([\w.-]+)\.([a-z]{2,})(\/\S*)?$/);
});



addBtn.addEventListener("click", function () {
  var name = bookmarkNameInput.value.trim();
  var url = bookmarkURLInput.value.trim();

  if (validateInputs(name, url)) {
    var bookmark = { name: name, url: url };
    bookmarksList.push(bookmark);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarksList));

    clearInputs();
    resetBorders();
    displayBookmarks();
  } else {
    alert("Please enter a valid Name and URL!");
    setBorders(name, url);
  }
});


function displayBookmarks() {
  var box = "";
  for (var i = 0; i < bookmarksList.length; i++) {
    box += `
      <tr class="tr2 bg-white border-bottom">
        <td>${i + 1}</td>
        <td>${bookmarksList[i].name}</td>
        <td>
          <button class="btn eee text-white" onclick="visitSite('${bookmarksList[i].url}')">
            <i class="fa-solid fa-eye"></i> Visit
          </button>
        </td>
        <td>
          <button class="btn bg-danger text-white" onclick="deleteBookmark(${i})">
            <i class="fa-solid fa-trash-can"></i> Delete
          </button>
        </td>
      </tr>
    `;
  }
  bookmarksTable.innerHTML = box;
}


function visitSite(url) {
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }
  window.open(url, "_blank");
}


function deleteBookmark(index) {
  bookmarksList.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarksList));
  displayBookmarks();
}


function clearInputs() {
  bookmarkNameInput.value = "";
  bookmarkURLInput.value = "";
}


function validateInputs(name, url) {
  var nameRegex = /^[A-Za-z0-9 ]{3,}$/;
  var urlRegex = /^(https?:\/\/)?([\w.-]+)\.([a-z]{2,})(\/\S*)?$/;
  return nameRegex.test(name) && urlRegex.test(url);
}


function validateLive(input, regex) {
  if (input.value.trim() === "") {
    input.style.borderColor = "#ced4da";
  } else if (regex.test(input.value.trim())) {
    input.style.borderColor = "green";
  } else {
    input.style.borderColor = "red";
  }
}


function setBorders(name, url) {
  var nameRegex = /^[A-Za-z0-9 ]{3,}$/;
  var urlRegex = /^(https?:\/\/)?([\w.-]+)\.([a-z]{2,})(\/\S*)?$/;

  bookmarkNameInput.style.borderColor = nameRegex.test(name) ? "green" : "red";
  bookmarkURLInput.style.borderColor = urlRegex.test(url) ? "green" : "red";
}


function resetBorders() {
  bookmarkNameInput.style.borderColor = "#ced4da";
  bookmarkURLInput.style.borderColor = "#ced4da";
}

