// ------------------------DOM---------------------------------
// DOM = HTML + JavaScript orqali jonlanadigan tuzilma
// HTML faylni brauzer yuklaganda, u:
// HTML kodni oqiydi
// Tuzilmani daraxt shakliga keltiradi
// Har bir tegni obyekt sifatida yaratadi
// document 🟩 1. document — hamma narsaning boshi
// document — bu butun HTML sahifaning ildiz (root) obyektidir. 

//  tugmani bosish
// btn.onclick = () => {

// tugmani ikki marta bosish
// btn.ondblclick = () => 

// 🟦 e nima?

// Event ishlatilganda funksiyaga event obyekti avtomatik keladi

// e.target — event sodir bo‘lgan elementning o‘zi.

// .addEventListener — bu JavaScriptda elementga hodisa (event) bog‘lash uchun ishlatiladigan metod.

// ⭐️ Nima qiladi?

// Biror HTML elementda hodisa sodir bo‘lganda (masalan, bosilganda, ustida sichqoncha harakatlanganda, klaviaturadan tugma bosilganda) shu hodisaga reaksiya beruvchi funksiyani ishga tushiradi.

// onchange bu qachonki inputga yozishni tugatib tashqariga chiqsak ishlaydi

// .append — bu JavaScript DOM metodi, u element ichiga yangi content qo‘shadi.

// ⭐️ Nima qiladi?

// Biror HTML elementning oxiriga yangi element, text yoki bir nechta narsani bir vaqtda qo‘shadi.

// ---------------------------------Date---------------------------------

// bu JavaScriptda oy yil kun ni chiqarish uchun vaqtni

// ⭐️ setTimeout nima?

// setTimeout — berilgan vaqtdan keyin funksiyani bir marta bajaradi

// setInterval — bu JavaScript taymeri, u berilgan funksiyani ma’lum vaqt oralig‘ida takror-takror bajaradi

// --------------------Array----------------------
// 1. Spread operator (...) – array yoki object elementlarini “ochish”

// Agar ... array oldida ishlatilsa, u array elementlarini “ochib” boshqa array yoki funksiya chaqiruviga tarqatad

// Array — bu JavaScript’da bir nechta qiymatni bitta o‘zgaruvchida saqlaydigan ro‘yxat (massiv).

// ⭐️ Qisqa ma’nosi:

// Array = ko‘p qiymatlarni tartiblangan holda saqlaydigan konteyner.

// index bu malumotlarni joylashuv orni

// malumot qoshish
// fruits.push

// ⭐️ find nima?

// find — bu Array metodi.
// U array ichidagi shartga mos birinchi elementni topib beradi.

// Agar shartga mos element topilsa → shu element qaytadi

// Agar topilmasa → undefined qaytad

// array.forEach(element => 
// Har bir elementga bitta amal bajarish uchun ishlatiladi
// forEach hech narsa qaytarmaydi, faqat amal bajaradi

// filter bu malumotlarni saralash uchun ishlatiladi 

// 1. slice() - kesadi, lekin asl arrayga ta'sir qilmaydi

//  2. splice() - kesadi yoki qo'shadi va asl arrayga tasir qiladi

//     join(separator)
//   array elementlarini qo'shish

// split matinni arrayga aylantirish 

// reverse()array elementlarini teskarisiga aylantirish

// includes() bu qidiruv

// -----------------------------Function---------------------
// JavaScriptdagi funksiyalar
// Funksiyalar nima?
// Funksiyalar - bu ma'lum bir vazifani bajarish uchun yozilgan kod blokidir. U
// kodni tartibli, qisqa va qayta ishlatishga yaroqli qiladi.Funksiyalar bir necha qator kodni 1 joyga jamlaydi va kerak bolganda uni qayta qayta chaqirish imkoni beradi 

// 1) Function Declaration (klassik
// Qachon chaqirilsa ishlaydi


// return bilan natija qaytaradi

// Kod oldida ham chaqirish mumkin (hoisting tufayli)

// 2) Function Expression (o‘zgaruvchi ichida)
// Funksiya o‘zgaruvchiga tayinlanadi

// Hoisting ishlamaydi, ya’ni faqat tayinlagan joydan keyin chaqiriladi

// 3) Arrow Function (zamonaviy)
// Qisqa yozish usuli

// this bilan ishlashda farqi bor (muhim)

// Bir qatorda return yozish shart emas, arrow function avtomatik qaytaradi

// -----------------------------------Math----------------------------
// Math | JavaScript
// JavaScriptning Math Objectidagi matematika hisob-kitoblar uchun ishlatilinadi
// Ular global bolib, togridan-togri ishlatilinadi ?(Math bilan boshlanadi)

// Metod Bu  JavaScript funksiya

// 1- Metod abs() = modul

// 2 - Round Math.round(x) = oddiy yaxlitlash

// 3-floor Math.floor(x) = past yaxlitlash

// 4- cail Math.ceil(x) = tepa yaxlitlash

//  5- Math.trunc (x) Kasr qismini olib tashlaydi
// console.log(Math.trunc (2.123456789))

// 6- Math.random() 0 va 1 orasidagi rondom son

// Math.pow() => bu sonning darajasi

// Math.sign(4) => Son musbat,manfiy yoki 0 ekanligini aniqlaydi

// console.log(Math.sqrt(27)) => kvadrat ildiz

//   console.log(Math.cbrt(27)) => kub ildiz

// ----------------------------String---------------------------------
// 1️⃣ String nima?

// String — bu matnni saqlaydigan ma’lumot turi.

// Har qanday harflar, raqamlar yoki belgilar matn sifatida olinadi.

// String har doim qo‘shtirnoq " " yoki bitta ' ' ichida yoziladi.

// 1- length bu matnda nechta belgi borligini sanab beradi
// console.log(parol.leght);

// toUpperCase() => bu matnni katta harflarda qiladi

// toLowerCase() => bu matnni katta harflarda qiladi

// const boshharf = ism.charAt().toUpperCase();

//  .includes(str) => bu matn ichida qidirish
// let matn="Men taraqqiyotda dasturlashni organyapman"
// console.log(matn.includes('organyapman')) // true yoki false 
//  .endsWith(str) => bu matn oxiri nima bilan tugashini tekshiradi

// -------------------------------------Object-----------------------------
// 1️⃣ Object nima?

// Object — bu kalit-qiymat (key-value) juftliklarini saqlaydigan ma’lumot turi.

// Har bir qiymat kalit (key) orqali chaqiriladi.

// Qiymat (value) har qanday turdagi ma’lumot bo‘lishi mumkin: string, number, array, function va hatto boshqa object.
// Object - bu JavaScriptda 'malumotlarni saqlashni va tartinga solishni asosiy turi'
// object key - bu value jjuftliklaridan iborta boladi

// -------------------------For-------------------------
// for tsikli – biror amalni ma’lum miqdorda yoki shart bajarilgunga qadar takrorlash uchun ishlatiladi.

// for bu js da bir ishni bir necha marta takrorlash uchun 
// for — takrorlanadigan amalni bajaradi.

// for (klassik) → index bilan, for…of → element bilan, for…in → obyekt kalitlari bilan ishlaydi.

// for tsiklining asosiy xususiyatlari

// Tsikl boshlang‘ich qiymat, shart va qadamga ega.

// Shart false bo‘lganda tsikl to‘xtaydi.

// Array yoki raqamlar bilan ishlashda juda qulay.

// Ichida boshqa tsikl (for ichida for) ishlatish mumkin – bu nested loop deyiladi.