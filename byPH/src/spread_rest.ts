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

// spread operator in object
const myInfo: {
  names: string;
  age: number;
  male: boolean;
  familyMember: string[];
} = {
  names: "fakhrul islam miraj",
  age: 23,
  male: true,
  familyMember: [...mirajFam], //! spread array into this object
};
console.log(myInfo);

const usersName = {
  userName: "miraj",
};
const userAge = {
  userAge: 23,
};

const userInfo = {
  ...usersName,
  ...userAge,
};
console.log(userInfo);

// rest operator in object
const sayEidSalam = (...input: string[]) => {
  return input.forEach((item) =>
    console.log(`Assalamu Alaikum ${item}, Eid Mubarak`),
  );
};
sayEidSalam(...mirajFam);
