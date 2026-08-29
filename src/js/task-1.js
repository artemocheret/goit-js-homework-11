let timeInMinutes = 60;

const timer1 = setInterval(() => {
  timeInMinutes--;
  console.log(`Залишилось хвилин: ${timeInMinutes}`);

  if (timeInMinutes === 30) {
    alert("Залишилось менше половини часу!");
  }

  if (timeInMinutes <= 0) {
    clearInterval(timer1);
    console.log("Час вичерпано!");
  }
}, 60000);