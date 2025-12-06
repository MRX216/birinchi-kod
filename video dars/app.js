const people = [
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
]

// filter bu malumotlarni saralash uchun ishlatiladi 
// 1. slice() - kesadi, lekin asl arrayga ta'sir qilmaydi
 // 2. splice() - kesadi yoki qo'shadi va asl arrayga tasir qiladi
//   join(separator)
// array elementlarini qo'shish
// split matinni arrayga aylantirish 
// reverse()array elementlarini teskarisiga yalantirish
// includes() bu qidiruv


// const filterdata = people.filter((item) => item.job == 'Dasturchi')
// console.log(filterdata)
// const filterdata = people.filter((item) => item.job == 'Dasturchi')
// console.log(filterdata)

// const fruits = ['nok', 'olma', 'uzum', 'anor', 'banan'];
// console.log(fruits.slice(2,4))
// console.log(fruits)

// const fruits = ['nok', 'olma', 'uzum', 'anor', 'banan'];
// console.log(fruits.splice(2,4))
// console.log(fruits)

// const fruits = ['nok', 'olma', 'uzum', 'anor', 'banan'];
// console.log(fruits.join(' '))

// let ism = 'Kamronbek-azizbek-Firdavs'
// console.log(ism.split('-'))
// const numbers = [9,8,7,6,5]
// console.log(numbers.reverse())
