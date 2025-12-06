// JAVASCRIPTDA OBYECTLAR

// {} - obyect

// const mashina = {
//     rang:"to'q kok",
//     model:"BMW",
//     yili:"2021",
//     ishlamoqda:"true"
// };

// objectni malumotini olish
// Dot notation (nuqta belgisi)
// console.log(mashina.rang)

// const talaba ={
//     ismFamilyasi:'Azizbek Qodirjanov',
//     yosh:15,
//     kurs:bitirgan
// }

// console.log(${talaba.ismFamilyasi} yoshi ${talaba.yosh} Tatu ${talaba.kusr})

// ------------------------------------------------------------------------

// const ttc = {
//     manzil:"Davlatobod",
//     monjal:"Tegen 2 qavat",
//     kurslar:"dasturlash ingliz tili rus tili koreys tili arab tili",
//     oquvchilar:"500+",
//     oqituvchilar:"30ta",
//     'darsvaqti':"8:00 20:00"
// }

// Braktec notation (qavs belgisi) bilan yani []
// let res = 'oquvchilar' dinamik key yasash
// console.log(ttc[res])

// console.log(ttc['darsvaqti'])


// {} - obyect 

// const Kamronbekjonxon = {
//     stil:'clasic',
//     yili:2005,
//     kurslari:'I T English',
//     qaysivaqtlardadrachitqiladi:'206767',
//     nechinchimkdaoqishi:58

// }

// console.log(Kamronbekjonxon.qaysivaqtlardadrachitqiladi)

const Kamronbekjonxon = {
    'stil':'clasic',
    yili:2005,
    kurslari:'I T English',
    qaysivaqtlardadrachitqiladi:'206767',
    nechinchimkdaoqishi:58

}
// let res = "kurslari"
// console.log(Kamronbekjonxon['stil'])

console.log(Kamronbekjonxon.nechinchimkdaoqishi,Kamronbekjonxon.stil,Kamronbekjonxon.yili)


console.log(Kamronbekjonxon.kurslari,Kamronbekjonxon.qaysivaqtlardadrachitqiladi)