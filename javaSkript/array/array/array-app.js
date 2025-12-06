// har bir elementda murojat qilish

const fruits = ['olma','uzum','shaftoli, banana',1];
fruits.forEach(item,index => {
    console.log((`${index} - ${item}`))
});

// har bir elementda murojat qilish va qayta ishlash
const cars = ['bmw','mers','supra, kamron chopra',1];
fruits.map(item,index => {
    console.log((`${index} - ${item}`))
});

// map va forEach farqi
// let nums = [22,3,2]
nums = nums.forEach((item) => item + 12)
console.log(nums)
// foreach da return bolmaydi
