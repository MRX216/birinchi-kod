  const date = new Date();
  // console.log(date.getFullYear()); Yilni olish
  //  let index = date.getMonth();
  // console.log(mymonth[index]);
  console.log(date.getDay());
  console.log(date.getHours());
  console.log(date.getMinutes());
  console.log(date.getSeconds());
  console.log(date.getMilliseconds());
  const watch = document.getElementById("watch");
  setInterval(() => {
      const date = new Date();
      let soat = date.getHours();
      let minute = date.getMinutes();
      let seconds = date.getSeconds();
      let fullHour = `${soat} : ${minute <10 ? `0${minute}`: minute } : ${seconds < 10 ? `0${seconds}` : seconds}`;
      watch.textContent = fullHour;
  },1000);
