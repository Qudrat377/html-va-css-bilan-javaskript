const h1 = document.querySelector(".h11");
const elInput = document.querySelector(".input");
const elBtn = document.querySelector(".bt1");
const elOutput = document.querySelector(".output");
const dan = document.createElement("h1");

elBtn.addEventListener("click", function () {
  if (elBtn.textContent === "ENG -> UZ") {
    elBtn.textContent = "UZ -> ENG";
  } else if (elBtn.textContent === "UZ -> ENG") {
    elBtn.textContent = "ENG -> UZ";
  }
});

elInput.addEventListener("input", function () {
  if (elBtn.textContent === "ENG -> UZ") {
    const qiymat = elInput.value;

    for (let i = 0; i < lugat.length; i++) {
      let belgi = lugat[i].en;
      if (belgi === qiymat) {
        // console.log(belgi);
        dan.textContent = [belgi + " --> " + lugat[i].uz];
        elOutput.textContent = dan.textContent;
        h1.textContent = "";
        lugat.forEach((item) => {
          if (qiymat === item.en) {
            const h2 = document.createElement("h2");
            h2.textContent = [item.en + " --> " + item.uz];
            h1.appendChild(h2);
          }
        });
        if (qiymat !== belgi) {
          elOutput.textContent = "";
        }
      }
    }
  }

  if (elBtn.textContent === "UZ -> ENG") {
    const qiymat = elInput.value;

    for (let i = 0; i < lugat.length; i++) {
      let belgi = lugat[i].uz;
      if (belgi === qiymat) {
        dan.textContent = [lugat[i].uz + " --> " + lugat[i].en];
        elOutput.textContent = dan.textContent;
        h1.textContent = "";
        lugat.forEach((item) => {
          if (qiymat === item.uz) {
            const h2 = document.createElement("h2");
            h2.textContent = [item.uz + " --> " + item.en];
            h1.appendChild(h2);
          }
        });
      }
    }
  }
});
