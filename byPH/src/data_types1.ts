//! js data types
/**
 *todo Non Primitive
    object 
    array 
    function
    */

//! TS data types
/**
 *todo Non Primitive
    array
    object
    function
    class
    interface
    type alias
    enum
    tuple
 */

//! array

let bazarList: string[] = ["eggs", "milk", "oil"]; //todo string array
console.log(bazarList);
// bazarList.push(12)
// console.log(bazarList);

let bazarList1: (string | boolean | number)[] = [
  "eggs",
  "milk",
  "oil",
  true,
  12,
]; //todo own explored mixed type aray
console.log(bazarList1);
bazarList1.push(false);
console.log(bazarList1);
bazarList1.push(424);
console.log(bazarList1);
// bazarList1.push(null);
// console.log(bazarList1);

let marksList: number[] = [12, 43, 64, 77, 65, 24, 90]; //todo number array
console.log(marksList.length);
console.log(marksList);
marksList.push(99);
console.log(marksList.length);
console.log(marksList);

//! tuple
let person: [string, number] = ["miraj", 23];
console.log(person);

let person1: [string, number, boolean] = ["siraj", 34, false];
console.log(person1);

let couple: [string, string] = ["husband", "wife"];
console.log(couple);

//! refference type: object
const userInfo: {
  fathersName: "Abdul Kuddus Gazi"; //! value as a type. its called "litaral type" in ts
  readonly mothersName: "Lutfa Begum"; //! access modifire
  firstName: string;
  middleName?: string;
  lastName: string;
  age: number;
  isMan: boolean;
  isMarried?: boolean; //! its called "optional type" in ts
} = {
  fathersName: "Abdul Kuddus Gazi",
  mothersName: "Lutfa Begum",
  firstName: "fakhrul",
  lastName: "miraj",
  age: 23,
  isMan: true,
  isMarried: true,
};
console.log(userInfo);
