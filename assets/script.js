const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];

let rowEl = document.querySelector(".row");



// Ciclo i valori degli array e creo delle card
for (let i = 0; i < teamMembers.length; i++) {
  const singleMemberName = teamMembers[i].name;
  const singleMemberRole = teamMembers[i].role;
  const singleMemberEmail = teamMembers[i].email;
  const singleMemberImage = teamMembers[i].img;

  createCol(singleMemberName, singleMemberRole, singleMemberEmail, singleMemberImage)
}

function createCol(name, role, email, image, DOMpart) {
  const divEl = document.createElement("div");
  divEl.classList.add("col-md-4", "col-sm-12");
  divEl.innerHTML = `
  <div class="card mb-3 border-0 rounded-0 bg-black text-white">
  <div class="row g-0">
    <div class="col-md-4">
     <!-- Aggiungo io assets per non modificare l'array -->
      <img src="./assets/${image}" class="img-fluid" alt="propic">
    </div>
    <div class="col-md-8">
      <div class="card-body">
        <h5 class="card-title">${name}</h5>
        <p class="card-text">${role}</p>
        <p class="card-text">${email}</p>
      </div>
    </div>
  </div>
  </div>
  `
  rowEl.append(divEl)
}

