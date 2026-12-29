//! all about "function"
/**
 * types of function
 * normal function
 * arrow function
 * if inside of object: methods
 * when use in loop: callback function
 */

//* normal function
function add2numbers(a: number, b: number): number {
  return a + b;
}
let result = add2numbers(10, 2);
console.log(result);

//* arrow function
const add3numbers = (a: number, b: number, c: number): number => {
  return a + b + c;
};
console.log(add3numbers(0, 0, 120));

//* if inside of object: methods
const myWallet: {
  walletName: string;
  balance: number;
  deposit(depositedBalance: number): number;
  withdraw(withdrawalBalance: number): number;
} = {
  walletName: "master account",
  balance: 0,
  deposit(depositedBalance: number): number {
    this.balance += depositedBalance;
    return this.balance;
  },
  withdraw(withdrawalBalance: number): number {
    this.balance -= withdrawalBalance;
    return this.balance;
  },
};
console.log(myWallet);
myWallet.deposit(10000);
console.log(myWallet);
myWallet.withdraw(1200);
console.log(myWallet);

//* when use inside of a loop: callback function
const familyMem: string[] = [
  "ma",
  "baba",
  "vai",
  "bon",
  "dula vai",
  "vagina",
  "vagni",
];
console.log(familyMem)
let famName = familyMem.map((mem) =>mem.concat(' hi') )
console.log(famName)
