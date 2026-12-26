const themeBtn = document.getElementById("themeBtn");
const html = document.documentElement;

themeBtn.addEventListener("click", function(){
  html.classList.toggle("dark");
  if(html.classList.contains("dark")){
    themeBtn.textContent = "Light Mode";
  }else{
    themeBtn.textContent = "Dark Mode";
  }
})