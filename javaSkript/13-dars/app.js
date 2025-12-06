// const people = [
//     {
//         name: "Ali Karimov",
//         age: 28,
//         job: "Dasturchi",
//         male: true,
//         phoneUz: "+998 90 123 45 67",
//         phoneRu: "+7 926 123 45 67"
//     },
//     {
//         name: "Zarina Yuldasheva",
//         age: 24,
//         job: "Grafik dizayner",
//         male: false,
//         phoneUz: "+998 91 234 56 78",
//         phoneRu: "+7 925 234 56 78"
//     },
//     {
//         name: "Javohir Abduvaliev",
//         age: 31,
//         job: "Shifokor",
//         male: true,
//         phoneUz: "+998 93 345 67 89",
//         phoneRu: "+7 917 345 67 89"
//     },
//     {
//         name: "Dilnoza Tursunova",
//         age: 28,
//         job: "Dasturchi",
//         male: false,
//         phoneUz: "+998 94 456 78 90",
//         phoneRu: "+7 918 456 78 90"
//     },
//     {
//         name: "Bekzod Ergashev",
//         age: 35,
//         job: "Haydovchi",
//         male: true,
//         phoneUz: "+998 95 567 89 01",
//         phoneRu: "+7 919 567 89 01"
//     },
//     {
//         name: "Malika Qodirova",
//         age: 28,
//         job: "Dasturchi",
//         male: false,
//         phoneUz: "+998 97 678 90 12",
//         phoneRu: "+7 915 678 90 12"
//     },
//     {
//         name: "Sherzod Nazarov",
//         age: 30,
//         job: "Injener",
//         male: true,
//         phoneUz: "+998 99 789 01 23",
//         phoneRu: "+7 916 789 01 23"
//     },
//     {
//         name: "Gulrux Oybekova",
//         age: 26,
//         job: "Marketolog",
//         male: false,
//         phoneUz: "+998 88 890 12 34",
//         phoneRu: "+7 914 890 12 34"
//     },
// ]



// people.forEach((item) => {
//     console.log('ism',item.name)
//     console.log('yoshi',item.age)
//     console.log('kasbi',item.job)
//     console.log('telefon raqami',item.phoneUz)
// })

// filter bu malumotlarni saralash uchun ishlatiladi 
// const filterdata = people.filter((item) => item.job == 'Dasturchi')
// console.log(filterdata) 

// const filterdata = people.filter((item) => item.age == 28)
// console.log(filterdata)

// 1. slice() - kesadi, lekin asl arrayga ta'sir qilmaydi

// const fruits = ['olma', 'uzum', 'nok', 'anor', 'banan'];
//  console.log(fruits.slice(1,3))
//  console.log(fruits)

 // 2. splice() - kesadi yoki qo'shadi va asl arrayga tasir qiladi
// const fruits = ['olma', 'uzum', 'nok', 'anor', 'banan'];
// console.log(fruits.splice(1, 4, 'salom', 12))
// console.log(fruits)

//   join(separator)
// array elementlarini qo'shish
// const fruits = ['olma', 'uzum', 'nok', 'anor', 'banan'];
// console.log(fruits.join(' '))

// split matinni arrayga aylantirish 
// let ism = 'Azizbek-Kamronbek-Mardonbek'
// console.log(ism.split('-'))


// reverse()array elementlarini teskarisiga yalantirish
// const nums=[9, 8, 7, 6]
// console.log(nums.reverse())

// let ism = "Kamronbek"
// let arrism = ism.split('')
// console.log(arrism.reverse().join(''))

// includes() bu qidiruv
// const nums = [9, 8, 7, 6]

// const fruits = ['olma', 'uzum', 'nok', 'anor', 'banan'];

// console.log(fruits.includes('nok')) // array ichidar izlash agar bor bo'lsa ture bo'lmasa false index ni ichida qidiradi

