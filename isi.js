const coin = document.getElementById("coin");
const flipBtn = document.getElementById("flipBtn");
const hint = document.getElementById("hint")

flipBtn.addEventListener("click", () => {
  hint.classList.remove("show");
  coin.classList.add("show-text");

  coin.style.transform = "rotateY(720deg)";

  setTimeout(() => { 
    hint.innerHTML = "Flipping in process...";
    hint.classList.add("show")
  }, 300);

  setTimeout(() => {
    let isHeads = Math.random() < 0.5; // 50/50 chance
    let resultText = "";

    if (isHeads) {
      coin.style.transform = "rotateY(0deg)";
      resultText = "It's a 'YES'! <br> Go and do whatever you planned!"

    } else {
      coin.style.transform = "rotateY(180deg)";
      resultText =  "it's a 'No'. <br> Better luck next time.";
    }

    hint.classList.remove("show");
    setTimeout(() => {
      resultText += "<br> <br> Click on the button to flip again.";
      hint.innerHTML = resultText; //innerHTML so we can use html tags in here
      hint.classList.add("show"); 
    }, 4000) //naurr this one appears 1500ms after the coin flip (4500-3000) or 4500ms after the button clicked

  }, 3000)
});