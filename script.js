
const cars = [
  ["Fiat 126p", "Popularny „Maluch” z Polski."],
  ["Porsche 911", "Legendarne auto sportowe."],
  ["Ford Mustang", "Amerykańska ikona motoryzacji."],
  ["Volkswagen Golf", "Praktyczny samochód kompaktowy."],
  ["Toyota Corolla", "Jeden z najpopularniejszych modeli na świecie."],
  ["Mazda MX-5", "Lekki sportowy kabriolet."]
];


const facts = [
  "Karl Benz opatentował swój automobil w 1886 roku.",
  "Fiat 126p produkowano w Polsce od 1973 do 2000 roku.",
  "Trzypunktowy pas bezpieczeństwa opracowano w firmie Volvo."
];


const randomHue = Math.floor(Math.random() * 360);
document.body.style.backgroundColor = `hsl(${randomHue}, 60%, 90%)`;


const randomIndex = Math.floor(Math.random() * facts.length);
document.getElementById("fact").textContent = facts[randomIndex];


for (const [name, description] of cars) {
  document.getElementById("cars").innerHTML += `
    <div class="col-md-4">
      <div class="card card-body h-100">
        <h5>${name}</h5>
        <p class="mb-0">${description}</p>
      </div>
    </div>`;
}


function logIn() {
  const userName = document.getElementById("login").value.trim();
  const message = document.getElementById("message");

  if (userName === "") {
    message.textContent = "Uzupełnij poprawnie formularz – wpisz login.";
  } else {
    message.textContent = `Witaj ${userName}!`;
  }
}
