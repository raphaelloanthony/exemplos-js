// Fazer uma contagem entre 10 e 20
for(let i = 10; i <= 50; i+=5){
  console.log(i);

  
}

let numero1 = Math.ceil(Math.random()*100);
let numero2= Math.ceil(Math.random()*100);

// ordem crescente
if(numero1 > numero2) {
  console.log(numero2, numero1);
  
} else if(numero2 > numero1) {
  console.log(numero1, numero2);
} else {
  console.log(numero1, numero2);
}