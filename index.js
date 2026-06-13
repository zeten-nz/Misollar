//8_Amaliy_Topshiriqlar_JS_Ozgaruvchilar_va_malumot_turlari_misollar
let ism = "Ali";
console.log("1:", ism);
console.log("1-type:", typeof ism);


let yosh = 20;
console.log("2:", yosh);
console.log("2-type:", typeof yosh);

yosh = yosh + 5;
console.log("2-yangi yosh:", yosh);


const PI = 3.14;
console.log("3:", PI);
console.log("3-type:", typeof PI);


let a = 10;
let b = 5;
console.log("4:", a + b);


let matn = "Salom";
let son = 25;
let mantiqiy = true;
let aniqlanmagan;
let boshQiymat = null;

console.log("5-string:", typeof matn);
console.log("5-number:", typeof son);
console.log("5-boolean:", typeof mantiqiy);
console.log("5-undefined:", typeof aniqlanmagan);
console.log("5-null:", typeof boshQiymat);


var ism2 = "Ali";
ism2 = "Vali";
console.log("6:", ism2);


let tugilganYil = 2005;
let yoshHisob = 2025 - tugilganYil;
console.log("7:", yoshHisob);


let ism3 = "Ali";
let familiya = "Valiyev";
console.log("8:", ism3 + " " + familiya);


let ism4 = "Ali";
let yosh2 = 20;
console.log("9:", `Salom, men ${ism4}man, yoshim ${yosh2}`);


let x;
console.log("10:", x);


let y = null;
console.log("11:", y);


let ism5 = "Ali";
let yosh3 = 20;
let talabami = true;

console.log("12-ism:", typeof ism5);
console.log("12-yosh:", typeof yosh3);
console.log("12-talabami:", typeof talabami);


let soz = "JavaScript";
console.log("13:", soz.length);


let matnSon = "25";
let sonQiymat = Number(matnSon);
console.log("14:", sonQiymat);


let son2 = 100;
let matn2 = String(son2);
console.log("15:", matn2);


let son3 = 7;
let natija = son3 * 3;
console.log("16:", natija);


let soz1 = "Hello";
let soz2 = " World!";
console.log("17:", soz1 + soz2);


let rang = "Qizil";
console.log("18:", rang);

rang = "Ko'k";
console.log("18-yangi:", rang);


let ism6 = "Ali";
let familiya2 = "Valiyev";
let yosh4 = 20;

console.log("19:", ism6 + " " + familiya2 + ", " + yosh4 + " yosh");


let rost = true;
let yolgon = false;

console.log("20-true:", rost);
console.log("20-false:", yolgon);


console.log("21-null:", typeof null);
console.log("21-undefined:", typeof undefined);


console.log('22: Men "JS" ni o‘rganayapman.');


let son4 = 10;
son4++;
console.log("23:", son4);


let ism7 = "Ali", yosh5 = 20, kasb = "Talaba";
console.log("24:", ism7, yosh5, kasb);


let tugilganYil2 = 2003;
let yosh6 = 2025 - tugilganYil2;
console.log("25:", yosh6);


// 9-mavzu(4).if-else-switch-mantiqiy-operatorlar

console.log("if1");

let son1 = 5;

if (son1 > 0) {
    son1++;
}

console.log(son1);


console.log("if2");

let son02 = -3;

if (son02 > 0) {
    son02++;
} else {
    son02 -= 2;
}

console.log(son02);


console.log("if3");

let son03 = 0;

if (son03 > 0) {
    son03++;
} else if (son03 < 0) {
    son03 -= 2;
} else {
    son03 = 10;
}

console.log(son03);


console.log("if4");

let a1 = 5;
let b1 = -2;
let c1 = 8;

let musbat = 0;

if (a1 > 0) musbat++;
if (b1 > 0) musbat++;
if (c1 > 0) musbat++;

console.log(musbat);


console.log("if5");

let a2 = 5;
let b2 = -2;
let c2 = 0;

let musbat2 = 0;
let manfiy2 = 0;

if (a2 > 0) musbat2++;
if (a2 < 0) manfiy2++;

if (b2 > 0) musbat2++;
if (b2 < 0) manfiy2++;

if (c2 > 0) musbat2++;
if (c2 < 0) manfiy2++;

console.log("Musbat:", musbat2);
console.log("Manfiy:", manfiy2);


console.log("if6");

let x1 = 12;
let y1 = 7;

if (x1 > y1) {
    console.log(x1);
} else {
    console.log(y1);
}


console.log("if7");

let x2 = 12;
let y2 = 7;

if (x2 < y2) {
    console.log("1-son kichik");
} else {
    console.log("2-son kichik");
}


console.log("if8");

let x3 = 12;
let y3 = 7;

if (x3 > y3) {
    console.log(x3, y3);
} else {
    console.log(y3, x3);
}


console.log("if9");

let A = 15;
let B = 7;

if (A > B) {
    let temp = A;
    A = B;
    B = temp;
}

console.log("A =", A);
console.log("B =", B);


console.log("if10");

let A1 = 4;
let B1 = 8;

if (A1 !== B1) {
    let yigindi = A1 + B1;
    A1 = yigindi;
    B1 = yigindi;
} else {
    A1 = 0;
    B1 = 0;
}

console.log("A =", A1);
console.log("B =", B1);


console.log("case1");

let hafta = 3;

switch (hafta) {
    case 1: console.log("Dushanba"); break;
    case 2: console.log("Seshanba"); break;
    case 3: console.log("Chorshanba"); break;
    case 4: console.log("Payshanba"); break;
    case 5: console.log("Juma"); break;
    case 6: console.log("Shanba"); break;
    case 7: console.log("Yakshanba"); break;
    default: console.log("Xato");
}


console.log("case2");

let baho = 4;

switch (baho) {
    case 1: console.log("Yomon"); break;
    case 2: console.log("Qoniqarsiz"); break;
    case 3: console.log("Qoniqarli"); break;
    case 4: console.log("Yaxshi"); break;
    case 5: console.log("A'lo"); break;
    default: console.log("Xato");
}


console.log("case3");

let oy1 = 12;

switch (oy1) {
    case 12:
    case 1:
    case 2:
        console.log("Qish");
        break;

    case 3:
    case 4:
    case 5:
        console.log("Bahor");
        break;

    case 6:
    case 7:
    case 8:
        console.log("Yoz");
        break;

    case 9:
    case 10:
    case 11:
        console.log("Kuz");
        break;

    default:
        console.log("Xato");
}


console.log("case4");

let oy2 = 2;

switch (oy2) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        console.log(31);
        break;

    case 4:
    case 6:
    case 9:
    case 11:
        console.log(30);
        break;

    case 2:
        console.log(28);
        break;

    default:
        console.log("Xato");
}


console.log("case5");

let sonA = 20;
let sonB = 5;
let amal = 3;

switch (amal) {
    case 1:
        console.log(sonA + sonB);
        break;

    case 2:
        console.log(sonA - sonB);
        break;

    case 3:
        console.log(sonA / sonB);
        break;
    case 4:
        console.log(sonA * sonB);
        break;

    default:
        console.log("Xato");
}

//10.funksiya va massivlarga oid uy ishi

function PowerA3(a) {
  return a * a * a;
}

console.log("1:", PowerA3(3)); 

function PowerA234(a) {
  return {
    a2: a * a,
    a3: a * a * a,
    a4: a * a * a * a
  };
}

console.log("2:", PowerA234(2));

function MEAN(a, b) {
  let arifmetik = (a + b) / 2;
  let geometrik = Math.sqrt(a * b);

  return { arifmetik, geometrik };
}

console.log("3:", MEAN(4, 9));

function Triangle(a) {
  let perimeter = 3 * a;
  let area = (Math.sqrt(3) / 4) * a * a;

  return { perimeter, area };
}

console.log("4:", Triangle(5));

function RectPS(x1, y1, x2, y2) {
  let a = Math.abs(x2 - x1);
  let b = Math.abs(y2 - y1);

  let P = 2 * (a + b);
  let S = a * b;

  return { P, S };
}

console.log("5:", RectPS(1, 2, 4, 6));

function DigitCountSum(n) {
  let str = n.toString();
  let count = str.length;
  let sum = 0;

  for (let i of str) {
    sum += Number(i);
  }

  return { count, sum };
}

console.log("6:", DigitCountSum(12345));

function InvertDigit(n) {
  return Number(n.toString().split("").reverse().join(""));
}

console.log("7:", InvertDigit(1234));

function AddRightDigit(k, r) {
  return Number(k.toString() + r.toString());
}

console.log("8:", AddRightDigit(123, 5));

function AddLeftDigit(k, r) {
  return Number(r.toString() + k.toString());
}

console.log("9:", AddLeftDigit(123, 7));

function Swap(arr) {
  let temp = arr[0];
  arr[0] = arr[1];
  arr[1] = arr[2];
  arr[2] = arr[3];
  arr[3] = temp;

  return arr;
}

console.log("10:", Swap([1, 2, 3, 4]));


let n1 = 5;
let arr1 = [];

for(let i = 0; i < n1; i++){
    arr1.push(i * 2 + 1);
}

console.log("Array1:", arr1);


let n2 = 5;
let arr2 = [];

for(let i = 0; i < n2; i++){
    arr2.push(2 ** i);
}

console.log("Array2:", arr2);


let n3 = 5;
let A3 = 3;
let D3 = 2;

let arr3 = [];

for(let i = 0; i < n3; i++){
    arr3.push(A3 + i * D3);
}

console.log("Array3:", arr3);


let n4 = 5;
let A4 = 2;
let D4 = 3;

let arr4 = [];

for(let i = 0; i < n4; i++){
    arr4.push(A4 * (D4 ** i));
}

console.log("Array4:", arr4);


let n5 = 7;
let arr5 = [1, 1];

for(let i = 2; i < n5; i++){
    arr5.push(arr5[i - 1] + arr5[i - 2]);
}

console.log("Array5:", arr5);


let arr18 = [10, 20, 5, 30, 15];

let last18 = arr18[arr18.length - 1];
let natija18 = 0;

for(let i = 0; i < arr18.length; i++){
    if(arr18[i] < last18){
        natija18 = arr18[i];
        break;
    }
}

console.log("Array18:", natija18);


let arr19 = [10, 15, 18, 30, 20];

let natija19 = 0;

for(let i = 1; i < arr19.length - 1; i++){
    if(arr19[i] > arr19[0] && arr19[i] < arr19[arr19.length - 1]){
        natija19 = arr19[i];
        break;
    }
}

console.log("Array19:", natija19);


let arr20 = [10, 20, 30, 40, 50];
let K20 = 1;
let L20 = 3;

let sum20 = 0;

for(let i = K20; i <= L20; i++){
    sum20 += arr20[i];
}

console.log("Array20:", sum20);


let arr21 = [10, 20, 30, 40, 50];
let K21 = 1;
let L21 = 3;

let sum21 = 0;

for(let i = K21; i <= L21; i++){
    sum21 += arr21[i];
}

let orta21 = sum21 / (L21 - K21 + 1);

console.log("Array21:", orta21);


let arr22 = [10, 20, 30, 40, 50];
let K22 = 1;
let L22 = 3;

let sum22 = 0;

for(let i = 0; i < arr22.length; i++){
    if(i < K22 || i > L22){
        sum22 += arr22[i];
    }
}

console.log("Array22:", sum22);