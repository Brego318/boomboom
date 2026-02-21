// 3.1
let num1 = 7.45, num2 = '13.56';
num2 = Number(num2);
let result = Math.round(num1) * Math.round(num2);
if (typeof document !== "undefined") {
  document.write(result + "<br>");
}

// 3.2
let a = 20.3;
let b = 27.2;
let sum = (a + b).toFixed(2);
if (typeof document !== "undefined") {
  document.write(sum + "<br>");
}

// 3.3
let num = 77;
let root = Math.sqrt(num);
let result3 = Math.round(root / 10) * 10;
console.log(result3);

// 3.4
let num4 = 3.55;
let cube = Math.pow(num4, 3);
let result4 = Math.round(cube / 100) * 100;
console.log(result4);

// 3.5
function info(text) {
  if (typeof alert !== "undefined") {
    alert(text);
  }
}

// 3.6
function exponentiation(x, y) {
  let res = Math.pow(x, y);
  if (typeof alert !== "undefined") {
    alert(res);
  }
  return res;
}

// 3.7
function isEven(n) {
  if (n % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

// 3.8
function cutString(str, count) {
  return str.slice(0, count);
}

// 3.9
function address(addr) {
  if (typeof document !== "undefined") {
    let el = document.getElementById("my-Address");
    if (el) {
      el.innerHTML += "<br>" + addr;
    }
  }
}

if (typeof prompt !== "undefined") {
  let userAddress = prompt("შეიყვანე მისამართი:");
  address(userAddress);
}

// 3.10
function roundProduct(x, y) {
  let product = x * y;
  console.log(Math.round(product / 10) * 10);     // ათეულამდე
  console.log(Math.round(product));               // ერთეულამდე
  console.log(Math.round(product / 100) * 100);   // ასეულამდე
}