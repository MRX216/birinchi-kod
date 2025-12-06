// Math | JavaSkript

// JavaSkriptning Math objectidagi metodlar matematik hisob-kitoblar uchun ishlatiladi 
// Ular global object bo'lib, to'g'ridan-to'g'ri ishlatiladi ?(Math bilan boshlanadi)

// 1- metod abs() = modul
// 2 - round Math.round(x) = oddiy yaxlitlash
// 3 - floor Math.floor(x) = past yaxlitlash
// 4 - ceil Math.ceil(x) = tepa yaxlash
// 5 - Math.trunc(x)  kars qismini olib tashlaydi
// 6 - Math.random() 0 va 1 orasidagi random son

// | -5 | = 5
// | -4 | = 4

// console.log(Math.abs(-5))

// 2 - round Math.round(x) = oddiy yaxlitlash
// console.log(Math.round(7.3))
// console.log(Math.round(7.6))

// 3 - floor Math.floor(x) = past yaxlitlash
// console.log(Math.floor(10.9))

// 4 - ceil Math.ceil(x) = tepa yaxlash

// console.log(Math.ceil(10.1))

// 5 - Math.trunc(x)  kars qismini olib tashlaydi

// console.log(Math.trunc(7.434734394349348398344983))

// 6 - Math.random() 0 va 1 orasidagi random son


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

// let randomber = Math.random() * 10
// let res = Math.trunc(randomber)
// console.log(people[res])