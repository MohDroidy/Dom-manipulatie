const name= 'Moh';

const button = document.getElementById('button');
const text= document.getElementById("Hi");
text.style.display = 'none';

button.addEventListener("click", function() {
  document.getElementById("Hi").innerHTML = 'Hi ' + name;



const colors = ['red', 'blue', 'black', 'gray', 'green'];
const randomColor = Math.floor(Math.random() * 5);

text.style.color = colors[randomColor];

// switch (randomColor) {
//   case 0:
//     text.style.color = 'red';
//     break;
//   case 1:
//   text.style.color = 'blue';
//     break;
//   case 2:
//    text.style.color = 'black';
//     break;
//   case 3:
//    text.style.color = 'gray';
//     break;
//   case 4:
//    text.style.color = 'green';
//     break;
// }

if (text.style.display === 'none') {
    text.style.display = 'block';
} else {
    text.style.display = 'none';
}


});

//function functionName //functie los uitschrijven, tip voor de volgende keer
