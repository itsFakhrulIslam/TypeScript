//! spread operator

// spread operator in array
const mirajFam = ["Ami", "heart", "ma", "son"];
const luckyFam = ["lucky", "yousuf", "labib", "adiba"];
const jakiaFam = ["jakia", "jahangir", "jikrullah", "jakaria"];
const shamiFam = ["shamima", "shid", "usman", "suyaib"];
const habibFam = ["habiba", "ahmed", "ayan"];
console.log(mirajFam);
// mirajFam.push(luckyFam, jakiaFam, shamiFam, habibFam); 
mirajFam.push(...luckyFam, ...jakiaFam, ...shamiFam, ...habibFam);
console.log("my family", mirajFam);
