let button = document. querySelector('button');

button.addEventListener('click', function() {
  alert("Thanks for Booking !! Please wait a moment")
})

setTimeout(() => {
  let tableNumber = Math.floor(Math.random()*50)+1;
  alert(`Your Table number is:${tableNumber}`);
},10000);

