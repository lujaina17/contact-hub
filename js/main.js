var contactImg = document.getElementById("contactImg");
var fullName = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var email = document.getElementById("email");
var address = document.getElementById("address");
var group = document.getElementById("group");
var notes = document.getElementById("notes");
var favorite = document.getElementById("favorite");
var emergency = document.getElementById("emergency");
var contactSearch = document.getElementById("search");
var currentIndex = "";
var contactList = [];
var contactFav = [];
var contactEmg = [];



var storedContacts = localStorage.getItem("contactContainer");
if (storedContacts) {
  contactList = JSON.parse(storedContacts);
  displayContact();
  getFavorites();
  getEmergencies();
 
}





function addContact() {


  var newContact = {
    contactImg: contactImg.files[0] ? `images/${contactImg.files[0].name}` : "",
    fullName: fullName.value.trim(),
    phoneNumber: phoneNumber.value,
    email: email.value.trim(),
    address: address.value.trim(),
    group: group.value,
    notes: notes.value.trim(),
    favorite: favorite.checked,
    emergency: emergency.checked,
  };

  if (validateName()){
    if (validateNumber()) 
       { contactList.push(newContact);

  localStorage.setItem("contactContainer", JSON.stringify(contactList));
Swal.fire({
  position: "top-center",
  icon: "success",
  title: "Your work has been saved",
  showConfirmButton: false,
  timer: 1500
});
  displayContact();
  clearForm();
  getFavorites();
  getEmergencies();
    
  }
  else{
    Swal.fire({
  icon: "error",
  title: "Missing Phone",
  text: "Please enter a phone number!",
  
});
  }}

   else{
     Swal.fire({
  icon: "error",
  title: "Missing Name",
  text: "Please enter a name for the contact!",
  
});
  }
      
    }
    
  function validateName() {
  var nameRegex = /^[A-Za-z\s]{2,50}$/;
  var nameError=document.getElementById("nameError")

  if (nameRegex.test(fullName.value)) {
   nameError.classList.add("d-none")
    return true;
  } else {
    nameError.classList.remove("d-none")
    return false;
  }

}
function validateNumber(){
    var phoneRegex=/^(010|011|012|015)[0-9]{8}$/
var phoneError=document.getElementById("phoneError")
if(phoneRegex.test(phoneNumber.value)){
  phoneError.classList.add("d-none");
  return true;}
   else {
    phoneError.classList.remove("d-none")
    return false;
  }
}

function clearForm() {
  (contactImg.value = ""),
    (fullName.value = ""),
    (phoneNumber.value = ""),
    (email.value = ""),
    (address.value = ""),
    (group.value = ""),
    (notes.value = ""),
    (emergency.value = ""),
    (favorite.value = "");
}

function displayContact() {

  if (contactList.length === 0) {
    document.getElementById("datas").innerHTML = `
      <div class="mt-5 d-flex flex-column justify-content-center align-items-center">
        <p class="text-secondary">No contacts found</p>
        <p style="color:#99A1AF">Click "Add Contact" to get started</p>
      </div>`;
    document.getElementById("totalCount").innerHTML = 0;
    return;
  }
  var cartona = "";
  for (var i = 0; i < contactList.length; i++) {
    cartona += `
<div class='col-12 col-md-6'>
  <div class="card cardo mb-2 rounded-4 ">
    <div class="card-body">
      <h5 class="card-title">
        <div class="d-flex flex-row align-items-center">
          <div class="avatar me-2">
  ${
    contactList[i].contactImg
      ? `<img src="${contactList[i].contactImg}" alt="${contactList[i].fullName}">`
      : `<span>${contactList[i].fullName.charAt(0).toUpperCase()}</span>`
  }
</div>
          <div class="flex-column">
            <p class="mb-2 fs-6 fw-bold">${contactList[i].fullName}</p>
            <p class="mb-0 text-secondary" style="font-size:14px">
              <span class="p-1 rounded-2  me-1" style="background-color:#DBEAFE">
                <i class="fa-solid fa-phone " style="color:#155DFC"></i>
              </span> ${contactList[i].phoneNumber}
            </p>
          </div>
        </div>
      </h5>

      ${contactList[i].email ? `<p class="card-text mt-2 text-secondary">
        <span class="rounded-2 p-1 me-1" style="background-color:#EDE9FE">
          <i class="fa-solid fa-envelope " style="color:#7F22FE"></i>
        </span>
        ${contactList[i].email}
      </p>` : ""}

      ${contactList[i].address ? `<p class="card-text mt-2 text-secondary ">
        <span class="rounded-2 p-1 me-1" style="background-color:#D0FAE5">
          <i class="fa-solid fa-location-dot text-success "></i>
        </span>
        ${contactList[i].address}
      </p>` : ""}

      ${contactList[i].group && contactList[i].group!== "Select a group" ? `<div class="grouped rounded-2 p-1 d-inline-block" style="background-color:#DBEAFE">
        <p class="mb-0 fw-bold" style="color:#3447E6">${contactList[i].group}</p>
      </div>` : ""}

    </div>

    <div class="card-header d-flex flex-row justify-content-between rounded-4 p-3">
      <div>
        <a href="tel:${contactList[i].phoneNumber}" style="text-decoration:none;">
          <span class="call p-1 rounded-2" style="background-color:#ECFDF5">
            <i class="fa-solid fa-phone " style="cursor:pointer; color:#009966"></i>
          </span>
        </a>
        ${contactList[i].email ? `<a href="mailto:${contactList[i].email}">
          <span class="msg ms-1 p-1 rounded-2" style="background-color:#F5F3FF">
            <i class="fa-solid fa-envelope " style="cursor:pointer;color:#7F22FE "></i>
          </span>
        </a>` : ""}
      </div>

      <div>
        <span class="star p-2 rounded-2">
          <i class="fa-star ${contactList[i].favorite ? "fa-solid text-warning" : "fa-regular"}" style="cursor:pointer" onclick="toggleFavorite(${i})"></i>
        </span>
        <span class="heart p-2 rounded-2">
          <i style="cursor:pointer" onclick="toggleEmergency(${i})" class="fa-heart ${contactList[i].emergency ? "fa-solid fa-heart-pulse text-danger" : "fa-regular"}"></i>
        </span>
        <span class="pen p-2 rounded-2">
          <i class="fa-solid fa-pen" style="cursor:pointer;" data-bs-toggle="modal" data-bs-target="#staticBackdrop" onclick="updateData(${i})"></i>
        </span>
        <span class="trash p-2 rounded-2">
          <i class="fa-solid fa-trash " style="cursor:pointer;"  onclick="deleteContact(${i})"></i>
        </span>
      </div>
    </div>
  </div>
</div>`;
  }
  document.getElementById("datas").innerHTML = cartona;
  localStorage.setItem("contactContainer", JSON.stringify(contactList));
  document.getElementById('totalCount').innerHTML = contactList.length;
}


function deleteContact(index) {
  Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
contactList.splice(index, 1);
  localStorage.setItem("contactContainer", JSON.stringify(contactList));
  displayContact();
  getFavorites();
  getEmergencies()
  checkContact()

    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});
  
  

  
}

function searchContact() {
  var lastSearch = contactSearch.value.trim();
 
  var cartona = "";
  for (let i = 0; i < contactList.length; i++) {
    if (
      contactList[i].fullName.toLowerCase().includes(lastSearch) ||
      contactList[i].phoneNumber.includes(lastSearch.toLowerCase()) ||
      contactList[i].email.toLowerCase().includes(lastSearch.toLowerCase())
    ) {
      cartona += `
<div class='col-12 col-md-6'>
  <div class="card cardo mb-2 rounded-4 ">
    <div class="card-body">
      <h5 class="card-title">
        <div class="d-flex flex-row align-items-center">
          <div class="avatar me-2">
  ${
    contactList[i].contactImg
      ? `<img src="${contactList[i].contactImg}" alt="${contactList[i].fullName}">`
      : `<span>${contactList[i].fullName.charAt(0).toUpperCase()}</span>`
  }
</div>
          <div class="flex-column">
            <p class="mb-2 fs-6 fw-bold">${contactList[i].fullName}</p>
            <p class="mb-0 text-secondary" style="font-size:14px">
              <span class="p-1 rounded-2  me-1" style="background-color:#DBEAFE">
                <i class="fa-solid fa-phone " style="color:#155DFC"></i>
              </span> ${contactList[i].phoneNumber}
            </p>
          </div>
        </div>
      </h5>

      ${contactList[i].email ? `<p class="card-text mt-2 text-secondary">
        <span class="rounded-2 p-1 me-1" style="background-color:#EDE9FE">
          <i class="fa-solid fa-envelope " style="color:#7F22FE"></i>
        </span>
        ${contactList[i].email}
      </p>` : ""}

      ${contactList[i].address ? `<p class="card-text mt-2 text-secondary ">
        <span class="rounded-2 p-1 me-1" style="background-color:#D0FAE5">
          <i class="fa-solid fa-location-dot text-success "></i>
        </span>
        ${contactList[i].address}
      </p>` : ""}

      ${contactList[i].group && contactList[i].group!== "Select a group" ? `<div class="grouped rounded-2 p-1 d-inline-block" style="background-color:#DBEAFE">
        <p class="mb-0 fw-bold" style="color:#3447E6">${contactList[i].group}</p>
      </div>` : ""}

    </div>

    <div class="card-header d-flex flex-row justify-content-between rounded-4 p-3">
      <div>
        <a href="tel:${contactList[i].phoneNumber}" style="text-decoration:none;">
          <span class="call p-1 rounded-2" style="background-color:#ECFDF5">
            <i class="fa-solid fa-phone " style="cursor:pointer; color:#009966"></i>
          </span>
        </a>
        ${contactList[i].email ? `<a href="mailto:${contactList[i].email}">
          <span class="msg ms-1 p-1 rounded-2" style="background-color:#F5F3FF">
            <i class="fa-solid fa-envelope " style="cursor:pointer;color:#7F22FE "></i>
          </span>
        </a>` : ""}
      </div>

      <div>
        <span class="star p-2 rounded-2">
          <i class="fa-star ${contactList[i].favorite ? "fa-solid text-warning" : "fa-regular"}" style="cursor:pointer" onclick="toggleFavorite(${i})"></i>
        </span>
        <span class="heart p-2 rounded-2">
          <i style="cursor:pointer" onclick="toggleEmergency(${i})" class="fa-heart ${contactList[i].emergency ? "fa-solid fa-heart-pulse text-danger" : "fa-regular"}"></i>
        </span>
        <span class="pen p-2 rounded-2">
          <i class="fa-solid fa-pen" style="cursor:pointer;" data-bs-toggle="modal" data-bs-target="#staticBackdrop" onclick="updateData(${i})"></i>
        </span>
        <span class="trash p-2 rounded-2">
          <i class="fa-solid fa-trash " style="cursor:pointer;"  onclick="deleteContact(${i})"></i>
        </span>
      </div>
    </div>
  </div>
</div>`;
     
    }
  }
  
  document.getElementById("datas").innerHTML = cartona;
  
}

function updateData(index) {
  currentIndex = index;
  (fullName.value = contactList[index].fullName),
    (phoneNumber.value = contactList[index].phoneNumber),
    (email.value = contactList[index].email),
    (address.value = contactList[index].address),
    (group.value = contactList[index].group),
    (notes.value = contactList[index].notes),
    (emergency.checked = contactList[index].emergency),
    (favorite.checked = contactList[index].favorite);

  localStorage.setItem("contactContainer", JSON.stringify(contactList));
}

function addUpdatedData() {
  var newContact = {
    contactImg: contactImg.files[0] ? `images/${contactImg.files[0].name}` : "",
    fullName: fullName.value.trim(),
    phoneNumber: phoneNumber.value,
    email: email.value.trim(),
    address: address.value.trim(),
    group: group.value,
    notes: notes.value.trim(),
    favorite: favorite.checked,
    emergency: emergency.checked,
  };
  contactList.splice(currentIndex, 1, newContact);
  localStorage.setItem("contactContainer", JSON.stringify(contactList));
Swal.fire({
  position: "top-center",
  icon: "success",
  title: "Your work has been updated successfully",
  showConfirmButton: false,
  timer: 1500
});
  clearForm();
   validateName();
  validateNumber();
  displayContact();
  getFavorites();
  getEmergencies();
 
}

function submitContact() {
  if (currentIndex === "") {
    addContact();
  } else {
    addUpdatedData();
    currentIndex = "";
    displayContact();
    localStorage.setItem("contactContainer", JSON.stringify(contactList));
  }
}

function getFavorites() {
  contactFav=[]
  for (let i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite) {
      contactFav.push(contactList[i]);
    }
  }
  var cartona = "";
  
  for (let i = 0; i < contactFav.length; i++) {
  
    cartona += ` 
  <div class="favi row g-0 bg-light rounded-2 align-items-center mb-2 p-2" style=cursor:pointer>

  
  <div class="col-auto">
  ${
    contactFav[i].contactImg
      ? `<img src="${contactFav[i].contactImg}"
              class="img-fluid rounded-2"
              style="width:45px; height:45px; object-fit:cover;"
              alt="${contactFav[i].fullName}">`
      : `<div class="avatar" style="width:45px; height:45px; font-size:18px;">
           ${contactFav[i].fullName.charAt(0).toUpperCase()}
         </div>`
  }
</div>



  
  <div class="col d-flex flex-column justify-content-center ms-2">
    <h6 class="mb-0">${contactFav[i].fullName}</h6>
    <small class="text-dark">${contactFav[i].phoneNumber}</small>
  </div>

  
  <div class="col-auto">
    <span class="p-2 rounded-2" style="background-color: #D0FAE5; cursor:pointer;">
    <a href="tel:${contactFav[i].phoneNumber}" style="text-decoration:none;">
      <i class="fa-solid fa-phone" style="color:#009966"></i>
    </span>
    </a>
  </div>

</div>

          `;
  }
  document.getElementById("favs").innerHTML = cartona;
  document.getElementById('favCount').innerHTML=contactFav.length
}

function getEmergencies() {
  contactEmg=[]
  for (let i = 0; i < contactList.length; i++) {
    if (contactList[i].emergency) {
      contactEmg.push(contactList[i]);
    }
  }
  var cartona = "";
  for (let i = 0; i < contactEmg.length; i++) {
    cartona += ` 
  <div class="secondary row g-0 bg-light rounded-2 align-items-center mb-2 p-2" style=cursor:pointer;>

  
  <div class="col-auto">
  ${
    contactEmg[i].contactImg
      ? `<img src="${contactEmg[i].contactImg}"
              class="img-fluid rounded-2"
              style="width:45px; height:45px; object-fit:cover;"
              alt="${contactEmg[i].fullName}">`
      : `<div class="avatar" style="width:45px; height:45px; font-size:18px;">
           ${contactEmg[i].fullName.charAt(0).toUpperCase()}
         </div>`
  }
</div>


  
  <div class="col d-flex flex-column justify-content-center ms-2">
    <h6 class="mb-0">${contactEmg[i].fullName}</h6>
    <small class="text-dark">${contactEmg[i].phoneNumber}</small>
  </div>

  
  <div class="col-auto">
    <span class="p-2 rounded-2" style="background-color: #FFF2F3; cursor:pointer;">
    <a href="tel:${contactEmg[i].phoneNumber}" style="text-decoration:none;">
      <i class="fa-solid fa-phone" style="color:#FF2056"></i>
    </span>
    </a>
  </div>

</div>


   
          `;
  }
  document.getElementById("emgg").innerHTML = cartona;
  document.getElementById('emCount').innerHTML=contactEmg.length
}


function toggleFavorite(index) {
  contactList[index].favorite = !contactList[index].favorite;

  localStorage.setItem(
    "contactContainer",
    JSON.stringify(contactList)
  );

  displayContact();
  getFavorites();
}

function toggleEmergency(index){
  contactList[index].emergency = !contactList[index].emergency;

  localStorage.setItem(
    "contactContainer",
    JSON.stringify(contactList)
  );

  displayContact();
  getEmergencies();
}








  
  


