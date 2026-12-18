"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let a = 12;
let ab = 15;
let naam = "Anees";
let b = 14;
let c = 'string';
function arr() {
    return;
}
let status = "loading"; // ✅ Zaroori hai
// Agar : type na likhte toh TS isay sirf aam 'string' samajhta
console.log(status);
function handleInput(value) {
    if (typeof value === "string")
        console.log(value.toUpperCase());
    else if (typeof value === "number")
        console.log(value *= 2);
    else
        console.log("Unsupported type");
}
let tuple = [12, 22, naam];
function check(value) {
    if (typeof value === 'string')
        return 'string';
    else
        return value;
}
let num = 23;
let fakestring = 123;
console.log(typeof fakestring, typeof num);
const s1 = { id: 101, name: "Anees" };
console.log(s1.id);
const rolePermission = {
    admin: ["read", "write", "delete"],
    student: ["read"]
};
