export { };
let a = 12;
let ab: number = 15;
let naam: string = "Anees";
let b = 14;
let c = 'string';

function arr() {
    return;
}

let status: "loading" | "success" | "error" = "loading"; // ✅ Zaroori hai
// Agar : type na likhte toh TS isay sirf aam 'string' samajhta
console.log(status);

function handleInput(value: unknown) {
    if (typeof value === "string")
        console.log(value.toUpperCase());
    else if (typeof value === "number")
        console.log(value *= 2);
    else console.log("Unsupported type");
}

let tuple: [number, number, string] = [12, 22, naam];

function check(value: undefined) {
    if (typeof value === 'string') return 'string';
    else return value;
}

let num = 23;
let fakestring = (123 as unknown) as string;
console.log(typeof fakestring, typeof num);

interface Student {
    readonly id: number,
    name: string,
    phone?: string
}

const s1: Student = { id: 101, name: "Anees" };
console.log(s1.id);


// Interface ko aage barhana
interface Person { name: string; }
interface Teacher extends Person { subject: string; }

interface person { name: string }
interface student extends person { subject: string; }
interface Teacher extends person { subject: string }

// Type ko aage barhana
type BaseUser = { name: string };
type AdminUser = BaseUser & { role: string };


const rolePermission: Record<string, string[]> = {
    admin: ["read", "write", "delete"],
    student: ["read"]
}
