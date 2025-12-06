// // object - bu JavaSkript-da 'malumotlarni malumotlarni saqlash va tartibga solishni asosiy uslubi'
// // Oblect key-value juftliklaridan iborat bo'ladi

// const Kamronbek = {
//     ism: 'Kamronbek',
//     Telefon: '50678 pro max',
//     computer: 'apple pro max',
//     age: 15,
//     Fio: 'Sattarov',
//     'hobby': 'IT',
//     KunTartibi: {
//         '6:00': "uygonaman",
//         '8:00':"Maktabda Bolaman",
//         '13:00': "maktab tugaydi"
//     }
// }

// let tartib = Kamronbek.KunTartibi['6:00'];

// console.log(Kamronbek['ism'], Kamronbek['KunTartibi'], tartib)


let phone  = {
    name: 'samsung',
    hotira: '256',
    rangi: 'qora',
    narxi: '150$',
}

// object malumotb yangilash
phone.narxi = '1200$'
phone['name'] = 'iphone 17 pro'

// yangi malumot qo'shish

phone.chegirma = '100$'
phone.chegirma = '0$'


phone.ega = {
    ism: 'Kamronbek',
    nomer: '998 93-100-93-12' 
}

// malumot o'chirish 
 delete phone.name; 
delete phone.chegirma

// console.log(phone)


//-------------------------------------------------------------------------------

// object ichida funksiya ham bo'lishi mumkun - bulor metodlar deyiladi
 
let hisoblash = {
    a: 10,
    b: 5,
    // "THIS - kalit so'zi"
    //=============================
    // "this" - objectning o'ziga ishora qiladi 

    sayhi: () => {
        //console.log(this.a + this.b)
        console.log(this)
        // arraw funktionni ichida this ishlamaydi
    },
    ayirish: function () {
        console.log(this.a + this.b)
        //console.log(this.a - this.b)
    }
};
hisoblash.sayhi()
hisoblash.ayirish ()

