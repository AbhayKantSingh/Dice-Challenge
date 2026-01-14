const result_text = document.querySelector("h1");


if (sessionStorage.getItem("played")) {

  
  const random_1 = Math.floor(Math.random() * 6) + 1;
  const random_2 = Math.floor(Math.random() * 6) + 1;

  const randImg1 = "./images/dice" + random_1 + ".png";
  const randImg2 = "./images/dice" + random_2 + ".png";

  document.querySelector(".img1").setAttribute("src", randImg1);
  document.querySelector(".img2").setAttribute("src", randImg2);

  if (random_1 > random_2) {
    result_text.innerHTML = "Player 1 Wins 🚩";
  } 
  else if (random_1 < random_2) {
    result_text.innerHTML = "Player 2 Wins 🚩";
  } 
  else {
    result_text.innerHTML = "It's A Draw 🤝";
  }

} else {
  result_text.innerHTML = "Refresh Me";
  sessionStorage.setItem("played", true);
}
