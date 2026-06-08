let button = document.querySelectorAll(".car-item>button")
button.forEach(function(btn){
btn.addEventListener("click",function(){
    alert("you book this car")
})
});