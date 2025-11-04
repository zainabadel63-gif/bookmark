var SiteName = document.getElementById("SiteName");
var SiteURL = document.getElementById("SiteURL");
var submitBTN = document.querySelector(".btn-brown");
var siteList=[];

// Cheek the siteList
if (localStorage.getItem("storageData") == null) {
  siteList = [];
} else {
  siteList = JSON.parse(localStorage.getItem("storageData"));
}

// Display the siteList
displaySites();

// Add site to the siteList
function addSite() {
  var data = {
    sName: SiteName.value,
    sURL: SiteURL.value,
  };
  siteList.push(data);

  // Display the siteList after adding the new site & clear the inputs for adding a new site again
  localStorage.setItem("storageData", JSON.stringify(siteList));
  clearInputs();
  displaySites();
}

// Submit adding the site when clicking the button
submitBTN.addEventListener("click", function () {
  addSite();
});

// Clear the inputs for adding a new site again
function clearInputs() {
  SiteName.value = null;
  SiteURL.value = null;
}

// Adding all sites in the HTML to be displayed
function displaySites() {
  var bookmark = "";
  for (var i = 0; i < siteList.length; i++) {
    bookmark += `
            <div class="col-2"><p>${i + 1}</p></div>
            <div class="col-6"><p>${siteList[i].sName}</p></div>
            <div class="col-2"><button class="btn btn-limegreen btn-sm p-2">
                <a href="${
                  siteList[i].sURL
                }" class="text-decoration-none text-white">
                    <i class="fa-solid fa-eye fa-sm"></i> <span>Visit</span>
                </a>
            </button></div>
            <div class="col-2"><button onclick="toDeleteItem(${i})" class="btn btn-danger btn-sm p-2 " id="deleteItem" ><i class="fa-solid fa-trash-can"></i> Delete</button></div>
        `;
  }
  document.querySelector("#bookmark").innerHTML = bookmark;
}

// Delete the site 
function toDeleteItem(deletedIndex) {
  siteList.splice(deletedIndex, 1);
  localStorage.setItem("storageData", JSON.stringify(siteList));
  displaySites();
}

