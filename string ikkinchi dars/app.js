// .includes(str) => bu matn ichida qidirish
let matn="Men taraqqiyotda dasturlashni organyapman"
console.log(matn.includes('organyapman')) // true yoki false 
// .endsWith(str) => bu matn oxiri nima bilan tugashini tekshiradi

const people = [
     {
        name: "Azizbek Qodirjanov",
        age: 15,
        job: "Dasturchi",
        male: true,
        phoneUz: "+998 50 075 70 11",
        phoneRu: "+7 926 123 45 67"
    },
    {
        name: "Ali Karimov",
        age: 28,
        job: "Dasturchi",
        male: true,
        phoneUz: "+998 90 123 45 67",
        phoneRu: "+7 926 123 45 67"
    },
    {
        name: "Zarina Yuldasheva",
        age: 24,
        job: "Grafik dizayner",
        male: false,
        phoneUz: "+998 91 234 56 78",
        phoneRu: "+7 925 234 56 78"
    },
    {
        name: "Javohir Abduvaliev",
        age: 31,
        job: "Shifokor",
        male: true,
        phoneUz: "+998 93 345 67 89",
        phoneRu: "+7 917 345 67 89"
    },
    {
        name: "Dilnoza Tursunova",
        age: 28,
        job: "Dasturchi",
        male: false,
        phoneUz: "+998 94 456 78 90",
        phoneRu: "+7 918 456 78 90"
    },
    {
        name: "Bekzod Ergashev",
        age: 35,
        job: "Haydovchi",
        male: true,
        phoneUz: "+998 95 567 89 01",
        phoneRu: "+7 919 567 89 01"
    },
    {
        name: "Malika Qodirova",
        age: 28,
        job: "Dasturchi",
        male: false,
        phoneUz: "+998 97 678 90 12",
        phoneRu: "+7 915 678 90 12"
    },
    {
        name: "Sherzod Nazarov",
        age: 30,
        job: "Injener",
        male: true,
        phoneUz: "+998 99 789 01 23",
        phoneRu: "+7 916 789 01 23"
    },
    {
        name: "Gulrux Oybekova",
        age: 26,
        job: "Marketolog",
        male: false,
        phoneUz: "+998 88 890 12 34",
        phoneRu: "+7 914 890 12 34"
    },
];

let fio ='Sattarova';

console.log(fio.endsWith("ova")); // bu matn oxirini nima bilan tugagani
// tekshirish
// const result = people.filter((item) =>  item.name.endsWith("va"));
// console.log(result);

// endsWith() => matn boshi nima bilan boshlanishini tekshiradi

// const result = people.filter((item) => item.phoneUz .startWith("+998"))
// console.log('uzb foydalanuvchilari',result)

// padEnd(count,value)
// console.log("salom".padEnd(122,'.'));

// padStart(count,value)
// console.log("22".padStart(25,".").padEnd(30,"."));
// console.log();

// let email="qodirjanovazizbek17@gmail.com";
// r*******************@gmail.com

// console.log(email.indexOf(@));
("@")
let bosh = email.charAt();
let oxiri = email.slice(email.indexOf("@"))
let result = bosh.padEnd(12,"*") + oxiri;
console.log(result)

// let password = "     paroll12345  ";
// let res = password.trim() // matn boshida va oxirida bosh joylarni olib tashlash
// console.log(res)

// repeat('salom'.repeat(count)) => biz bergan mattnni bir necha marta takrorlash
console.log('slaom  '.repeat(12))

replace('soz',"replece" ) // bu matn ichida birinchi topilgan elementni almashtirish

let ball = "siz 2 -marta 2 baxo oldingiz";

console.log(ball.replace("2","5"));

console.log(ball.replaceAll("2","5"));

// salom [] salom []  [] sasha

let res = eval("12"*"12")
console.log(res)