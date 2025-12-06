// Math.pow(x) => bu sonning darajasi
console.log(Math.pow(4, 5))
// Math.sign(4) => Son musbat,manfiy yoki 0 ekanligini aniqlaydi

console.log(Math.sign(-2))

let son = 0;
if (Math.sign(son) ==1){
    console.log("son musbat")
}
else if (Math.sign(son) == -1){
        console.log('son manfiy')
    }
    else{
        console.log('0')
    }
   
5 = 5 
// console.log(Math.sqrt(27)) => kvadrat ildiz

//   console.log(Math.cbrt(27)) => kub ildiz

let parol = '12345';

// 1- length bu matnda nechta belgi borligini sanab beradi
console.log(parol.leght);

// if (parol.leght <=6) {
//     console.log("parol xato! kamida 6 ta harf bolishi kerak")
// }
// else{
//     console.log('tizimga hush kelibsiz')
// }

// let text= 'salom'
// console.log(text.charAtat(-1))

// toUpperCase() => bu matnni katta harflarda qiladi

// console.log('salom'.toUpperCase('salom')) // res = SALOM

// toLowerCase() => bu matnni katta harflarda qiladi
console.log('salom'.toLowerCase('SALOM')) // res = salom

let ism = "Azizbek";
console.log(ism.charAt()) // birinchi harfni ajratib oladi
console.log(ism.slice(2,5));

const boshharf = ism.charAt().toUpperCase();
let qolganqism = ism.slice(1);
let toliqism = boshharf + qolganqism;

console.log(toliqism)


