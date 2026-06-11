// Fixed unrolled P5.js Modal Functions visualization
let fun = 0;
let mySelect;

const function_list = [
  "falsum ,  falsum ,  falsum ,  falsum ,  falsum ,  falsum ,  falsum ",
  "peir ,  peir ,  peir ,  peir ,  peir ,  peir ,  peir ",
  "ncimp ,  ncimp ,  ncimp ,  ncimp ,  ncimp ,  ncimp ,  ncimp ",
  "neg1 ,  neg1 ,  neg1 ,  neg1 ,  neg1 ,  neg1 ,  neg1 ",
  "nimp ,  nimp ,  nimp ,  nimp ,  nimp ,  nimp ,  nimp ",
  "neg2 ,  neg2 ,  neg2 ,  neg2 ,  neg2 ,  neg2 ,  neg2 ",
  "xor ,  xor ,  xor ,  xor ,  xor ,  xor ,  xor ",
  "shef ,  shef ,  shef ,  shef ,  shef ,  shef ,  shef ",
  "conj ,  conj ,  conj ,  conj ,  conj ,  conj ,  conj ",
  "eq ,  eq ,  eq ,  eq ,  eq ,  eq ,  eq ",
  "pr2 ,  pr2 ,  pr2 ,  pr2 ,  pr2 ,  pr2 ,  pr2 ",
  "imp ,  imp ,  imp ,  imp ,  imp ,  imp ,  imp ",
  "pr1 ,  pr1 ,  pr1 ,  pr1 ,  pr1 ,  pr1 ,  pr1 ",
  "cimp ,  cimp ,  cimp ,  cimp ,  cimp ,  cimp ,  cimp ",
  "disj ,  disj ,  disj ,  disj ,  disj ,  disj ,  disj ",
  "verum ,  verum ,  verum ,  verum ,  verum ,  verum ,  verum ",
  "peir ,  falsum ,  falsum ,  peir ,  peir ,  peir ,  ncimp ",
  "peir ,  falsum ,  falsum ,  peir ,  peir ,  peir ,  nimp ",
  "peir ,  falsum ,  falsum ,  peir ,  peir ,  peir ,  xor ",
  "peir ,  falsum ,  falsum ,  peir ,  peir ,  peir ,  shef ",
  "peir ,  falsum ,  falsum ,  peir ,  peir ,  peir ,  eq ",
  "peir ,  falsum ,  falsum ,  peir ,  peir ,  peir ,  imp ",
  "eq ,  falsum ,  falsum ,  falsum ,  peir ,  peir ,  cimp ",
  "eq ,  falsum ,  falsum ,  falsum ,  peir ,  ncimp ,  peir ",
  "eq ,  falsum ,  falsum ,  falsum ,  peir ,  ncimp ,  ncimp ",
  "eq ,  falsum ,  falsum ,  falsum ,  peir ,  ncimp ,  nimp ",
  "eq ,  falsum ,  falsum ,  falsum ,  peir ,  ncimp ,  xor ",
  "verum ,  xor ,  shef ,  shef ,  shef ,  shef ,  imp ",
  "verum ,  conj ,  eq ,  shef ,  shef ,  imp ,  imp ",
  "verum ,  conj ,  eq ,  shef ,  shef ,  disj ,  imp ",
  "verum ,  conj ,  eq ,  shef ,  conj ,  peir ,  imp ",
  "peir ,  nimp ,  eq ,  falsum ,  xor ,  xor ,  shef ",
  "peir ,  nimp ,  eq ,  falsum ,  xor ,  xor ,  imp ",
  "peir ,  nimp ,  eq ,  falsum ,  xor ,  shef ,  peir ",
  "peir ,  nimp ,  eq ,  falsum ,  peir ,  xor ,  nimp"
];

function setup() {
  createCanvas(1500, 1900);
  
  // Dropdown Connective Selector
  mySelect = createSelect();
  mySelect.position(1000, 110);
  mySelect.size(450);
  for (let i = 0; i < function_list.length; i++) {
    mySelect.option("Connective " + i + ": " + function_list[i], i);
  }
  mySelect.selected(0);
  mySelect.changed(() => {
    fun = parseInt(mySelect.value());
  });
}

function draw() {
  background(120);
  strokeWeight(3);

  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(600, 126.0, 700, 126.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(600, 146.0, 700, 146.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 0) {
    stroke(0, 0, 0);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(600, 468.0, 740, 468.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 255);
    line(620, 734.0, 820, 734.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(620, 754.0, 820, 754.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(255, 255, 255);
    line(620, 1380.0, 1000, 1380.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(620, 1400.0, 1000, 1400.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(620, 1420.0, 1000, 1420.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(620, 1494.0, 840, 1494.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 255, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 255);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(140, 0, 255);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 1) {
    stroke(0, 0, 0);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(600, 126.0, 700, 126.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(600, 146.0, 700, 146.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 255);
    line(620, 202.0, 760, 202.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 222.0, 760, 222.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 255);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(620, 430.0, 780, 430.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 255);
    line(620, 506.0, 800, 506.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 0);
    line(620, 526.0, 800, 526.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 582.0, 780, 582.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 0);
    line(620, 602.0, 780, 602.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 255);
    line(620, 734.0, 840, 734.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 754.0, 840, 754.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 255);
    line(620, 810.0, 880, 810.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 0);
    line(620, 830.0, 880, 830.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(640, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(640, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(620, 1190.0, 1000, 1190.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 0);
    line(620, 1210.0, 1000, 1210.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 255);
    line(620, 1266.0, 1080, 1266.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(620, 1286.0, 1080, 1286.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 1306.0, 1080, 1306.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(255, 255, 255);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(140, 0, 255);
    line(620, 1494.0, 860, 1494.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 255);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(140, 0, 255);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 0, 255);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 2) {
    stroke(0, 255, 0);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(620, 202.0, 720, 202.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(620, 222.0, 720, 222.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 255, 0);
    line(620, 430.0, 740, 430.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(620, 506.0, 740, 506.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(620, 526.0, 740, 526.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(620, 582.0, 740, 582.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(620, 602.0, 740, 602.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 255);
    line(620, 810.0, 780, 810.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(620, 830.0, 780, 830.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(0, 0, 0);
    line(660, 886.0, 780, 886.0);
  }
  if (Math.floor(fun) === 3) {
    stroke(255, 255, 0);
    line(660, 906.0, 780, 906.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(600, 126.0, 700, 126.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(600, 146.0, 700, 146.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 255);
    line(640, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(640, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 255);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(640, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 255);
    line(660, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(660, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(620, 582.0, 780, 582.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(620, 602.0, 780, 602.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 255);
    line(660, 734.0, 800, 734.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(660, 754.0, 800, 754.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 255);
    line(700, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(700, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(620, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(620, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(700, 1190.0, 920, 1190.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(700, 1210.0, 920, 1210.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(700, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 0);
    line(700, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 255);
    line(700, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(640, 1380.0, 940, 1380.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(640, 1400.0, 940, 1400.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(255, 255, 255);
    line(640, 1420.0, 940, 1420.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(140, 0, 255);
    line(660, 1494.0, 820, 1494.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(0, 255, 0);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 4) {
    stroke(140, 0, 255);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 102, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 102, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 5) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 102, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 102, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(600, 126.0, 700, 126.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(600, 146.0, 700, 146.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(620, 202.0, 760, 202.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(620, 222.0, 760, 222.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(620, 430.0, 780, 430.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(620, 506.0, 780, 506.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(620, 526.0, 780, 526.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(620, 582.0, 780, 582.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(620, 602.0, 780, 602.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(620, 734.0, 820, 734.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(620, 754.0, 820, 754.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(620, 810.0, 860, 810.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(620, 830.0, 860, 830.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(640, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(640, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 255, 255);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 0, 0);
    line(620, 1494.0, 840, 1494.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 0, 0);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(0, 0, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 0, 0);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 6) {
    stroke(255, 102, 0);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 102, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 102, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 102, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 102, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(620, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 0);
    line(620, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 255, 0);
    line(620, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(600, 468.0, 740, 468.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(620, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(620, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 0);
    line(620, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(620, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 0);
    line(660, 734.0, 860, 734.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(660, 754.0, 860, 754.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(620, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(620, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 0);
    line(660, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(660, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(700, 1190.0, 1080, 1190.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(700, 1210.0, 1080, 1210.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(700, 1266.0, 1080, 1266.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(700, 1286.0, 1080, 1286.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 0);
    line(700, 1306.0, 1080, 1306.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(640, 1380.0, 1000, 1380.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(640, 1400.0, 1000, 1400.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 0, 0);
    line(640, 1420.0, 1000, 1420.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 0, 0);
    line(660, 1494.0, 880, 1494.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(0, 255, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 255, 255);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 7) {
    stroke(255, 102, 0);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 255);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(600, 468.0, 740, 468.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 255);
    line(620, 582.0, 780, 582.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(620, 602.0, 780, 602.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 255);
    line(660, 734.0, 860, 734.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(660, 754.0, 860, 754.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(620, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(620, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(700, 1190.0, 1080, 1190.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(700, 1210.0, 1080, 1210.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(700, 1266.0, 1080, 1266.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(700, 1286.0, 1080, 1286.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 255);
    line(700, 1306.0, 1080, 1306.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(640, 1380.0, 1000, 1380.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(640, 1400.0, 1000, 1400.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 255);
    line(640, 1420.0, 1000, 1420.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(140, 0, 255);
    line(660, 1494.0, 880, 1494.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(255, 255, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 255, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 0);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 8) {
    stroke(0, 0, 255);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 102, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 102, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(600, 126.0, 700, 126.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(600, 146.0, 700, 146.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(620, 734.0, 820, 734.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(620, 754.0, 820, 754.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(140, 0, 255);
    line(620, 1494.0, 840, 1494.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(140, 0, 255);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(255, 255, 255);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(140, 0, 255);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 9) {
    stroke(0, 0, 255);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 102, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 102, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 10) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 102, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 102, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 102, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 102, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(600, 126.0, 700, 126.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(600, 146.0, 700, 146.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(620, 202.0, 720, 202.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 0);
    line(620, 222.0, 720, 222.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 255, 0);
    line(620, 430.0, 740, 430.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(620, 506.0, 740, 506.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(620, 526.0, 740, 526.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 0);
    line(620, 582.0, 740, 582.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(620, 602.0, 740, 602.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 0);
    line(660, 734.0, 800, 734.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(660, 754.0, 800, 754.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(620, 810.0, 780, 810.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(620, 830.0, 780, 830.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 0);
    line(660, 886.0, 780, 886.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(660, 906.0, 780, 906.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 255, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(700, 1190.0, 920, 1190.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 255, 0);
    line(700, 1210.0, 920, 1210.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(700, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 255, 0);
    line(700, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 0);
    line(700, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(640, 1380.0, 940, 1380.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(640, 1400.0, 940, 1400.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(0, 0, 0);
    line(640, 1420.0, 940, 1420.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 0, 0);
    line(660, 1494.0, 820, 1494.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 255);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 255, 0);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 11) {
    stroke(255, 0, 0);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 12) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(600, 126.0, 700, 126.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(600, 146.0, 700, 146.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 0);
    line(620, 734.0, 840, 734.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(620, 754.0, 840, 754.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(620, 1190.0, 1000, 1190.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 255, 0);
    line(620, 1210.0, 1000, 1210.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 0);
    line(620, 1266.0, 1080, 1266.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(620, 1286.0, 1080, 1286.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(620, 1306.0, 1080, 1306.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 0, 0);
    line(620, 1494.0, 860, 1494.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 102, 0);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 255);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 102, 0);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 102, 0);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 13) {
    stroke(255, 255, 0);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 0, 0);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(600, 468.0, 740, 468.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 0, 0);
    line(620, 506.0, 780, 506.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 526.0, 780, 526.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 0, 0);
    line(620, 734.0, 820, 734.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 754.0, 820, 754.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 810.0, 860, 810.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(620, 830.0, 860, 830.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 0, 0);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(0, 0, 0);
    line(620, 1380.0, 1000, 1380.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 1400.0, 1000, 1400.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 1420.0, 1000, 1420.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(620, 1494.0, 840, 1494.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 102, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 0, 0);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 14) {
    stroke(255, 255, 255);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(600, 126.0, 700, 126.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(600, 146.0, 700, 146.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 15) {
    stroke(255, 255, 255);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 255);
    line(620, 658.0, 760, 658.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 678.0, 760, 678.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 255);
    line(620, 734.0, 800, 734.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 754.0, 800, 754.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(140, 0, 255);
    line(620, 1494.0, 840, 1494.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(140, 0, 255);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(140, 0, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(140, 0, 255);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 16) {
    stroke(0, 0, 0);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 255);
    line(620, 658.0, 760, 658.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 678.0, 760, 678.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 255);
    line(620, 734.0, 800, 734.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 754.0, 800, 754.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(140, 0, 255);
    line(620, 1494.0, 840, 1494.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(140, 0, 255);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(140, 0, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(140, 0, 255);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 17) {
    stroke(0, 0, 0);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(620, 658.0, 760, 658.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 678.0, 760, 678.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(620, 734.0, 800, 734.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 754.0, 800, 754.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(140, 0, 255);
    line(620, 1494.0, 840, 1494.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(140, 0, 255);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(140, 0, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(140, 0, 255);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 18) {
    stroke(0, 0, 0);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(600, 468.0, 740, 468.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(620, 658.0, 780, 658.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(620, 678.0, 780, 678.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(620, 734.0, 860, 734.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(620, 754.0, 860, 754.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(620, 1380.0, 1000, 1380.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(255, 255, 255);
    line(620, 1400.0, 1000, 1400.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(620, 1420.0, 1000, 1420.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(140, 0, 255);
    line(620, 1494.0, 840, 1494.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(140, 0, 255);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 255, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(140, 0, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(140, 0, 255);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 19) {
    stroke(0, 0, 0);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(640, 658.0, 780, 658.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(640, 678.0, 780, 678.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(620, 734.0, 820, 734.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(620, 754.0, 820, 754.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(140, 0, 255);
    line(620, 1494.0, 840, 1494.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(140, 0, 255);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(255, 255, 255);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(140, 0, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(140, 0, 255);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 20) {
    stroke(0, 0, 0);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 255, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(140, 0, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 255, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(140, 0, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(620, 658.0, 780, 658.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(620, 678.0, 780, 678.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(620, 734.0, 840, 734.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(620, 754.0, 840, 754.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(140, 0, 255);
    line(620, 1494.0, 840, 1494.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(140, 0, 255);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(255, 255, 255);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(140, 0, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(140, 0, 255);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 21) {
    stroke(0, 0, 0);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(640, 658.0, 760, 658.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(640, 678.0, 760, 678.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(620, 734.0, 840, 734.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(620, 754.0, 840, 754.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(140, 0, 255);
    line(660, 1494.0, 880, 1494.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(255, 255, 255);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(640, 1646.0, 880, 1646.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 255, 0);
    line(640, 1666.0, 880, 1666.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 0);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 22) {
    stroke(0, 0, 255);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(600, 468.0, 740, 468.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 255);
    line(620, 658.0, 740, 658.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 678.0, 740, 678.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 255);
    line(620, 734.0, 780, 734.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 754.0, 780, 754.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(620, 1190.0, 1000, 1190.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(620, 1210.0, 1000, 1210.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(255, 255, 255);
    line(620, 1380.0, 1000, 1380.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 1400.0, 1000, 1400.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 1420.0, 1000, 1420.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(140, 0, 255);
    line(660, 1494.0, 880, 1494.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 255, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(640, 1646.0, 880, 1646.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 255, 0);
    line(640, 1666.0, 880, 1666.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 0);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 23) {
    stroke(0, 0, 255);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 255);
    line(620, 658.0, 740, 658.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 678.0, 740, 678.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 255);
    line(620, 734.0, 780, 734.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 754.0, 780, 754.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(620, 1190.0, 1000, 1190.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(620, 1210.0, 1000, 1210.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(140, 0, 255);
    line(660, 1494.0, 880, 1494.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 1570.0, 900, 1570.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 255, 0);
    line(620, 1590.0, 900, 1590.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(640, 1646.0, 880, 1646.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 255, 0);
    line(640, 1666.0, 880, 1666.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 0);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 24) {
    stroke(0, 0, 255);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 255);
    line(620, 658.0, 740, 658.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 678.0, 740, 678.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 255);
    line(620, 734.0, 780, 734.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 754.0, 780, 754.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(620, 1190.0, 1000, 1190.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(620, 1210.0, 1000, 1210.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(140, 0, 255);
    line(660, 1494.0, 880, 1494.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 1570.0, 900, 1570.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(255, 255, 0);
    line(620, 1590.0, 900, 1590.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(640, 1646.0, 880, 1646.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 255, 0);
    line(640, 1666.0, 880, 1666.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 0);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 25) {
    stroke(0, 0, 255);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(620, 658.0, 740, 658.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 678.0, 740, 678.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(620, 734.0, 780, 734.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 754.0, 780, 754.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(620, 1190.0, 1000, 1190.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(620, 1210.0, 1000, 1210.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(140, 0, 255);
    line(660, 1494.0, 880, 1494.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 1570.0, 900, 1570.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(255, 255, 255);
    line(620, 1590.0, 900, 1590.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(640, 1646.0, 880, 1646.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 255, 0);
    line(640, 1666.0, 880, 1666.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 0);
    line(620, 1722.0, 860, 1722.0);
  }
  if (Math.floor(fun) === 26) {
    stroke(0, 0, 255);
    line(620, 1742.0, 860, 1742.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(620, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 0);
    line(620, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 255, 0);
    line(620, 430.0, 780, 430.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(620, 506.0, 780, 506.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(620, 526.0, 780, 526.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 0);
    line(620, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(620, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(640, 658.0, 760, 658.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 255, 0);
    line(640, 678.0, 760, 678.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 0);
    line(660, 734.0, 840, 734.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(660, 754.0, 840, 754.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(620, 810.0, 820, 810.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(620, 830.0, 820, 830.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 0);
    line(660, 886.0, 860, 886.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(660, 906.0, 860, 906.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(700, 1190.0, 1080, 1190.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(700, 1210.0, 1080, 1210.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(700, 1266.0, 1080, 1266.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(700, 1286.0, 1080, 1286.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 0);
    line(700, 1306.0, 1080, 1306.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(640, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(640, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(0, 0, 0);
    line(640, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(140, 0, 255);
    line(660, 1494.0, 820, 1494.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(255, 255, 0);
    line(620, 1722.0, 900, 1722.0);
  }
  if (Math.floor(fun) === 27) {
    stroke(140, 0, 255);
    line(620, 1742.0, 900, 1742.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 255, 0);
    line(620, 430.0, 740, 430.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(620, 506.0, 740, 506.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(620, 526.0, 740, 526.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(600, 658.0, 780, 658.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(600, 678.0, 780, 678.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(600, 734.0, 840, 734.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(600, 754.0, 840, 754.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(620, 810.0, 780, 810.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(620, 830.0, 780, 830.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(620, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(620, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(700, 1190.0, 920, 1190.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(700, 1210.0, 920, 1210.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(640, 1266.0, 940, 1266.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 0);
    line(640, 1286.0, 940, 1286.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(640, 1306.0, 940, 1306.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(600, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(600, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 0);
    line(600, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 0, 0);
    line(620, 1494.0, 860, 1494.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 255, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(255, 102, 0);
    line(620, 1722.0, 900, 1722.0);
  }
  if (Math.floor(fun) === 28) {
    stroke(0, 0, 255);
    line(620, 1742.0, 900, 1742.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(640, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(620, 506.0, 740, 506.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(620, 526.0, 740, 526.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(600, 658.0, 780, 658.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(600, 678.0, 780, 678.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(600, 734.0, 840, 734.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(600, 754.0, 840, 754.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(620, 810.0, 780, 810.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(620, 830.0, 780, 830.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(620, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(620, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(700, 1190.0, 920, 1190.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 0);
    line(700, 1210.0, 920, 1210.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(640, 1266.0, 940, 1266.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 255, 0);
    line(640, 1286.0, 940, 1286.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(640, 1306.0, 940, 1306.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(600, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(600, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 0);
    line(600, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 0, 0);
    line(620, 1494.0, 860, 1494.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 255, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(255, 102, 0);
    line(620, 1722.0, 900, 1722.0);
  }
  if (Math.floor(fun) === 29) {
    stroke(0, 0, 255);
    line(620, 1742.0, 900, 1742.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(620, 430.0, 740, 430.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(620, 582.0, 740, 582.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(620, 602.0, 740, 602.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(600, 658.0, 760, 658.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(600, 678.0, 760, 678.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(600, 734.0, 800, 734.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(600, 754.0, 800, 754.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(620, 810.0, 780, 810.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(620, 830.0, 780, 830.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(620, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(620, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(700, 1190.0, 920, 1190.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 255, 0);
    line(700, 1210.0, 920, 1210.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(640, 1266.0, 940, 1266.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 0);
    line(640, 1286.0, 940, 1286.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(640, 1306.0, 940, 1306.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(600, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(600, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 0);
    line(600, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 0, 0);
    line(620, 1494.0, 860, 1494.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 255, 255);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(255, 102, 0);
    line(620, 1722.0, 900, 1722.0);
  }
  if (Math.floor(fun) === 30) {
    stroke(0, 0, 255);
    line(620, 1742.0, 900, 1742.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(620, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(600, 468.0, 740, 468.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(600, 658.0, 760, 658.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(600, 678.0, 760, 678.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(620, 734.0, 860, 734.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(620, 754.0, 860, 754.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(640, 1038.0, 900, 1038.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(640, 1058.0, 900, 1058.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(620, 1380.0, 1000, 1380.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 255, 255);
    line(620, 1400.0, 1000, 1400.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(620, 1420.0, 1000, 1420.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 0, 0);
    line(620, 1494.0, 860, 1494.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 255, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(0, 0, 0);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 31) {
    stroke(255, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(620, 430.0, 780, 430.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(600, 658.0, 760, 658.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(600, 678.0, 760, 678.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(620, 734.0, 840, 734.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(620, 754.0, 840, 754.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(640, 1038.0, 900, 1038.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(640, 1058.0, 900, 1058.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 0, 0);
    line(620, 1494.0, 860, 1494.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 255, 255);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(0, 0, 0);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 32) {
    stroke(255, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 102, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 255);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(140, 0, 255);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(620, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(600, 468.0, 740, 468.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(600, 658.0, 760, 658.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(600, 678.0, 760, 678.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(620, 734.0, 820, 734.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(620, 754.0, 820, 754.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(640, 1038.0, 860, 1038.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(640, 1058.0, 860, 1058.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(620, 1190.0, 1000, 1190.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 0);
    line(620, 1210.0, 1000, 1210.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 255, 255);
    line(620, 1380.0, 1000, 1380.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(620, 1400.0, 1000, 1400.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(620, 1420.0, 1000, 1420.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 0, 0);
    line(620, 1494.0, 860, 1494.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(620, 1570.0, 860, 1570.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 255, 0);
    line(620, 1590.0, 860, 1590.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(0, 0, 0);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 33) {
    stroke(255, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 255);
    line(150, 1525.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1525.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 102, 0);
    line(150, 1525.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 0, 0);
    line(150, 1525.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 255);
    line(150, 1525.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(140, 0, 255);
    line(150, 1525.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(150, 1525.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(150, 1525.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1000.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 102, 0);
    line(150, 1375.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 255);
    line(150, 1375.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(150, 1375.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1375.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 0, 0);
    line(150, 1375.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 0, 0);
    line(150, 1450.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(150, 1450.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(140, 0, 255);
    line(150, 1450.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1450.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 102, 0);
    line(150, 1450.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 255);
    line(150, 1150.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 102, 0);
    line(150, 1150.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(150, 1150.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(140, 0, 255);
    line(150, 1150.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1150.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(140, 0, 255);
    line(150, 1075.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(150, 1075.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 0, 0);
    line(150, 1075.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 255);
    line(150, 1075.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1075.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(150, 1300.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 0, 0);
    line(150, 1300.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 102, 0);
    line(150, 1300.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1300.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(150, 1300.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1525.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(150, 1225.0, 450, 1000.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(140, 0, 255);
    line(150, 1225.0, 450, 1375.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 255);
    line(150, 1225.0, 450, 1450.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1150.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1075.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(150, 1225.0, 450, 1300.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(150, 1225.0, 450, 1225.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 255);
    line(200, 800.0, 400, 800.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(200, 800.0, 400, 500.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(200, 800.0, 400, 700.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(200, 800.0, 400, 600.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 800.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 500.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 700.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(200, 500.0, 400, 600.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 800.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(200, 700.0, 400, 500.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(200, 700.0, 400, 700.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(200, 700.0, 400, 600.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 800.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(200, 600.0, 400, 500.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(200, 600.0, 400, 700.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(200, 600.0, 400, 600.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 255);
    line(225, 300.0, 375, 300.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(225, 300.0, 375, 150.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 300.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(225, 150.0, 375, 150.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 255);
    line(600, 50.0, 700, 50.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(600, 88.0, 700, 88.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(600, 126.0, 720, 126.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(600, 146.0, 720, 146.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 255);
    line(600, 202.0, 740, 202.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(600, 222.0, 740, 222.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 255);
    line(620, 278.0, 880, 278.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(620, 298.0, 880, 298.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(620, 318.0, 880, 318.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(620, 338.0, 880, 338.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(600, 392.0, 700, 392.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(600, 430.0, 760, 430.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(600, 468.0, 720, 468.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 255);
    line(600, 506.0, 760, 506.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(600, 526.0, 760, 526.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(600, 582.0, 760, 582.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(600, 602.0, 760, 602.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 255);
    line(620, 658.0, 740, 658.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(620, 678.0, 740, 678.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 255);
    line(620, 734.0, 800, 734.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(620, 754.0, 800, 754.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 255);
    line(600, 810.0, 800, 810.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(600, 830.0, 800, 830.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(600, 886.0, 840, 886.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(600, 906.0, 840, 906.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(620, 962.0, 820, 962.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(620, 982.0, 820, 982.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(620, 1038.0, 880, 1038.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(620, 1058.0, 880, 1058.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(620, 1114.0, 820, 1114.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(620, 1134.0, 820, 1134.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(620, 1190.0, 980, 1190.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 255, 0);
    line(620, 1210.0, 980, 1210.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 255);
    line(620, 1266.0, 960, 1266.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(620, 1286.0, 960, 1286.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(620, 1306.0, 960, 1306.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 255);
    line(620, 1380.0, 960, 1380.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(620, 1400.0, 960, 1400.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(620, 1420.0, 960, 1420.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 0, 0);
    line(620, 1494.0, 860, 1494.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 102, 0);
    line(620, 1570.0, 900, 1570.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 255, 0);
    line(620, 1590.0, 900, 1590.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(0, 0, 0);
    line(620, 1646.0, 860, 1646.0);
  }
  if (Math.floor(fun) === 34) {
    stroke(255, 0, 0);
    line(620, 1666.0, 860, 1666.0);
  }

  // Draw static node points
  stroke(0, 0, 0);
  strokeWeight(12);
  point(150, 1525.0);
  stroke(255, 255, 255);
  strokeWeight(12);
  point(150, 1000.0);
  stroke(0, 0, 255);
  strokeWeight(12);
  point(150, 1375.0);
  stroke(140, 0, 255);
  strokeWeight(12);
  point(150, 1450.0);
  stroke(255, 102, 0);
  strokeWeight(12);
  point(150, 1150.0);
  stroke(255, 0, 0);
  strokeWeight(12);
  point(150, 1075.0);
  stroke(0, 255, 0);
  strokeWeight(12);
  point(150, 1300.0);
  stroke(255, 255, 0);
  strokeWeight(12);
  point(150, 1225.0);
  stroke(0, 0, 0);
  strokeWeight(12);
  point(450, 1525.0);
  stroke(255, 255, 255);
  strokeWeight(12);
  point(450, 1000.0);
  stroke(0, 0, 255);
  strokeWeight(12);
  point(450, 1375.0);
  stroke(140, 0, 255);
  strokeWeight(12);
  point(450, 1450.0);
  stroke(255, 102, 0);
  strokeWeight(12);
  point(450, 1150.0);
  stroke(255, 0, 0);
  strokeWeight(12);
  point(450, 1075.0);
  stroke(0, 255, 0);
  strokeWeight(12);
  point(450, 1300.0);
  stroke(255, 255, 0);
  strokeWeight(12);
  point(450, 1225.0);
  stroke(0, 0, 0);
  strokeWeight(12);
  point(200, 800.0);
  stroke(255, 255, 255);
  strokeWeight(12);
  point(200, 500.0);
  stroke(0, 255, 0);
  strokeWeight(12);
  point(200, 700.0);
  stroke(255, 255, 0);
  strokeWeight(12);
  point(200, 600.0);
  stroke(0, 0, 0);
  strokeWeight(12);
  point(400, 800.0);
  stroke(255, 255, 255);
  strokeWeight(12);
  point(400, 500.0);
  stroke(0, 255, 0);
  strokeWeight(12);
  point(400, 700.0);
  stroke(255, 255, 0);
  strokeWeight(12);
  point(400, 600.0);
  stroke(0, 0, 0);
  strokeWeight(12);
  point(225, 300.0);
  stroke(255, 255, 255);
  strokeWeight(12);
  point(225, 150.0);
  stroke(0, 0, 0);
  strokeWeight(12);
  point(375, 300.0);
  stroke(255, 255, 255);
  strokeWeight(12);
  point(375, 150.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 50.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(700, 50.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(600, 88.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 88.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 126.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(620, 126.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(600, 146.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 146.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(700, 126.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(720, 126.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 146.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(720, 146.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 202.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 202.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(640, 202.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 222.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(620, 222.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(640, 222.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(720, 202.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(740, 202.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(760, 202.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(720, 222.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 222.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(760, 222.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 278.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 278.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(640, 278.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(660, 278.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(680, 278.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 278.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(720, 278.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 278.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 298.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 298.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(640, 298.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(660, 298.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(680, 298.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(700, 298.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(720, 298.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 298.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 318.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(620, 318.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(640, 318.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(660, 318.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(680, 318.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 318.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(720, 318.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 318.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 338.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(620, 338.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(640, 338.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(660, 338.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(680, 338.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(700, 338.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(720, 338.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 338.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(840, 278.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(860, 278.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(880, 278.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(900, 278.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(920, 278.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(940, 278.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(960, 278.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(980, 278.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(840, 298.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(860, 298.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(880, 298.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(900, 298.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(920, 298.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(940, 298.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(960, 298.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(980, 298.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(840, 318.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(860, 318.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(880, 318.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(900, 318.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(920, 318.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(940, 318.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(960, 318.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(980, 318.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(840, 338.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(860, 338.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(880, 338.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(900, 338.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(920, 338.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(940, 338.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(960, 338.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(980, 338.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(600, 392.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(700, 392.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 430.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(620, 430.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(640, 430.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(740, 430.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(760, 430.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(780, 430.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(600, 468.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(620, 468.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(720, 468.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(740, 468.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 506.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 506.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(640, 506.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(660, 506.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 526.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 526.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(640, 526.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(660, 526.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(740, 506.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(760, 506.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(780, 506.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 506.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(740, 526.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(760, 526.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(780, 526.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 526.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 582.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(620, 582.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(640, 582.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(660, 582.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 602.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 602.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(640, 602.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(660, 602.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(740, 582.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(760, 582.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(780, 582.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 582.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(740, 602.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(760, 602.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(780, 602.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 602.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 658.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 658.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(640, 658.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(660, 658.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 678.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 678.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(640, 678.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(660, 678.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(740, 658.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(760, 658.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(780, 658.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 658.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(740, 678.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(760, 678.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(780, 678.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 678.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 734.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 734.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(640, 734.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(660, 734.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(680, 734.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 734.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 754.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 754.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(640, 754.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(660, 754.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(680, 754.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 754.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(780, 734.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(800, 734.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(820, 734.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(840, 734.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(860, 734.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(880, 734.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(780, 754.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(800, 754.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(820, 754.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(840, 754.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(860, 754.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(880, 754.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 810.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 810.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(640, 810.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(660, 810.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(680, 810.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 810.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 830.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 830.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(640, 830.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(660, 830.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(680, 830.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 830.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(780, 810.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(800, 810.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(820, 810.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(840, 810.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(860, 810.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(880, 810.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(780, 830.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(800, 830.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(820, 830.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(840, 830.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(860, 830.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(880, 830.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 886.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 886.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(640, 886.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(660, 886.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(680, 886.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 886.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 906.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(620, 906.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(640, 906.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(660, 906.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(680, 906.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 906.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(780, 886.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(800, 886.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(820, 886.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(840, 886.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(860, 886.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(880, 886.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(780, 906.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 906.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(820, 906.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(840, 906.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(860, 906.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(880, 906.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 962.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 962.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(640, 962.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(660, 962.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(680, 962.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 962.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 982.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(620, 982.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(640, 982.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(660, 982.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(680, 982.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 982.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(780, 962.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(800, 962.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(820, 962.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(840, 962.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(860, 962.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(880, 962.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(780, 982.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 982.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(820, 982.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(840, 982.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(860, 982.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(880, 982.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1038.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 1038.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(640, 1038.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(660, 1038.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(680, 1038.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(700, 1038.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(720, 1038.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 1038.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(760, 1038.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1058.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(620, 1058.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(640, 1058.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(660, 1058.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(680, 1058.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(700, 1058.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(720, 1058.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(740, 1058.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(760, 1058.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(840, 1038.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(860, 1038.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(880, 1038.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(900, 1038.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(920, 1038.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(940, 1038.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(960, 1038.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(980, 1038.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1000, 1038.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(840, 1058.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(860, 1058.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(880, 1058.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(900, 1058.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(920, 1058.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(940, 1058.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(960, 1058.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(980, 1058.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1000, 1058.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1114.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 1114.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(640, 1114.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(660, 1114.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(680, 1114.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 1114.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1134.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 1134.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(640, 1134.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(660, 1134.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(680, 1134.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 1134.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(780, 1114.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(800, 1114.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(820, 1114.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(840, 1114.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(860, 1114.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(880, 1114.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(780, 1134.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(800, 1134.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(820, 1134.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(840, 1134.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(860, 1134.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(880, 1134.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1190.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 1190.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(640, 1190.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(660, 1190.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(680, 1190.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(700, 1190.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(720, 1190.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(740, 1190.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(760, 1190.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(780, 1190.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 1190.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(820, 1190.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1210.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 1210.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(640, 1210.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(660, 1210.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(680, 1210.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 1210.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(720, 1210.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 1210.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(760, 1210.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(780, 1210.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(800, 1210.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(820, 1210.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(900, 1190.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(920, 1190.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(940, 1190.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(960, 1190.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(980, 1190.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(1000, 1190.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(1020, 1190.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(1040, 1190.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1060, 1190.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1080, 1190.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1100, 1190.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1120, 1190.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(900, 1210.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(920, 1210.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(940, 1210.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(960, 1210.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(980, 1210.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1000, 1210.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1020, 1210.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1040, 1210.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1060, 1210.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(1080, 1210.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(1100, 1210.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1120, 1210.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1266.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 1266.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(640, 1266.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(660, 1266.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(680, 1266.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(700, 1266.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(720, 1266.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 1266.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(760, 1266.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(780, 1266.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 1266.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(820, 1266.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1286.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 1286.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(640, 1286.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(660, 1286.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(680, 1286.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 1286.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(720, 1286.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(740, 1286.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(760, 1286.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(780, 1286.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 1286.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(820, 1286.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1306.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(620, 1306.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(640, 1306.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(660, 1306.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(680, 1306.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 1306.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(720, 1306.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 1306.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(760, 1306.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(780, 1306.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(800, 1306.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(820, 1306.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(920, 1266.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(940, 1266.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(960, 1266.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(980, 1266.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1000, 1266.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1020, 1266.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1040, 1266.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1060, 1266.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1080, 1266.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1100, 1266.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1120, 1266.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1140, 1266.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(920, 1286.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(940, 1286.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(960, 1286.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(980, 1286.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1000, 1286.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1020, 1286.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1040, 1286.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1060, 1286.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(1080, 1286.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(1100, 1286.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1120, 1286.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1140, 1286.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(920, 1306.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(940, 1306.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(960, 1306.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(980, 1306.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1000, 1306.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1020, 1306.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1040, 1306.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1060, 1306.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1080, 1306.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1100, 1306.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1120, 1306.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1140, 1306.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1380.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 1380.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(640, 1380.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(660, 1380.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(680, 1380.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(700, 1380.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(720, 1380.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 1380.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(760, 1380.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(780, 1380.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 1380.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(820, 1380.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1400.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 1400.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(640, 1400.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(660, 1400.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(680, 1400.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 1400.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(720, 1400.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(740, 1400.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(760, 1400.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(780, 1400.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(800, 1400.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(820, 1400.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1420.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(620, 1420.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(640, 1420.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(660, 1420.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(680, 1420.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(700, 1420.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(720, 1420.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(740, 1420.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(760, 1420.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(780, 1420.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(800, 1420.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(820, 1420.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(920, 1380.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(940, 1380.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(960, 1380.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(980, 1380.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1000, 1380.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1020, 1380.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1040, 1380.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1060, 1380.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1080, 1380.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1100, 1380.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1120, 1380.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1140, 1380.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(920, 1400.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(940, 1400.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(960, 1400.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(980, 1400.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(1000, 1400.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1020, 1400.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1040, 1400.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(1060, 1400.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(1080, 1400.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(1100, 1400.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(1120, 1400.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1140, 1400.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(920, 1420.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(940, 1420.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(960, 1420.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(980, 1420.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1000, 1420.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1020, 1420.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1040, 1420.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1060, 1420.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1080, 1420.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(1100, 1420.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1120, 1420.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(1140, 1420.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1494.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 1494.0);
  stroke(0, 0, 255);
  strokeWeight(10);
  point(640, 1494.0);
  stroke(255, 102, 0);
  strokeWeight(10);
  point(660, 1494.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(680, 1494.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(700, 1494.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(800, 1494.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(820, 1494.0);
  stroke(0, 0, 255);
  strokeWeight(10);
  point(840, 1494.0);
  stroke(255, 102, 0);
  strokeWeight(10);
  point(860, 1494.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(880, 1494.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(900, 1494.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1570.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 1570.0);
  stroke(0, 0, 255);
  strokeWeight(10);
  point(640, 1570.0);
  stroke(140, 0, 255);
  strokeWeight(10);
  point(660, 1570.0);
  stroke(255, 0, 0);
  strokeWeight(10);
  point(680, 1570.0);
  stroke(255, 102, 0);
  strokeWeight(10);
  point(700, 1570.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(720, 1570.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 1570.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1590.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(620, 1590.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(640, 1590.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(660, 1590.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(680, 1590.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(700, 1590.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(720, 1590.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 1590.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(820, 1570.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(840, 1570.0);
  stroke(0, 0, 255);
  strokeWeight(10);
  point(860, 1570.0);
  stroke(140, 0, 255);
  strokeWeight(10);
  point(880, 1570.0);
  stroke(255, 0, 0);
  strokeWeight(10);
  point(900, 1570.0);
  stroke(255, 102, 0);
  strokeWeight(10);
  point(920, 1570.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(940, 1570.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(960, 1570.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(820, 1590.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(840, 1590.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(860, 1590.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(880, 1590.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(900, 1590.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(920, 1590.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(940, 1590.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(960, 1590.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1646.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 1646.0);
  stroke(0, 0, 255);
  strokeWeight(10);
  point(640, 1646.0);
  stroke(140, 0, 255);
  strokeWeight(10);
  point(660, 1646.0);
  stroke(255, 0, 0);
  strokeWeight(10);
  point(680, 1646.0);
  stroke(255, 102, 0);
  strokeWeight(10);
  point(700, 1646.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(720, 1646.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 1646.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1666.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 1666.0);
  stroke(255, 102, 0);
  strokeWeight(10);
  point(640, 1666.0);
  stroke(255, 0, 0);
  strokeWeight(10);
  point(660, 1666.0);
  stroke(140, 0, 255);
  strokeWeight(10);
  point(680, 1666.0);
  stroke(0, 0, 255);
  strokeWeight(10);
  point(700, 1666.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(720, 1666.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 1666.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(820, 1646.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(840, 1646.0);
  stroke(0, 0, 255);
  strokeWeight(10);
  point(860, 1646.0);
  stroke(140, 0, 255);
  strokeWeight(10);
  point(880, 1646.0);
  stroke(255, 0, 0);
  strokeWeight(10);
  point(900, 1646.0);
  stroke(255, 102, 0);
  strokeWeight(10);
  point(920, 1646.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(940, 1646.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(960, 1646.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(820, 1666.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(840, 1666.0);
  stroke(255, 102, 0);
  strokeWeight(10);
  point(860, 1666.0);
  stroke(255, 0, 0);
  strokeWeight(10);
  point(880, 1666.0);
  stroke(140, 0, 255);
  strokeWeight(10);
  point(900, 1666.0);
  stroke(0, 0, 255);
  strokeWeight(10);
  point(920, 1666.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(940, 1666.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(960, 1666.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1722.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(620, 1722.0);
  stroke(0, 0, 255);
  strokeWeight(10);
  point(640, 1722.0);
  stroke(140, 0, 255);
  strokeWeight(10);
  point(660, 1722.0);
  stroke(255, 0, 0);
  strokeWeight(10);
  point(680, 1722.0);
  stroke(255, 102, 0);
  strokeWeight(10);
  point(700, 1722.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(720, 1722.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 1722.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(600, 1742.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(620, 1742.0);
  stroke(255, 0, 0);
  strokeWeight(10);
  point(640, 1742.0);
  stroke(255, 102, 0);
  strokeWeight(10);
  point(660, 1742.0);
  stroke(0, 0, 255);
  strokeWeight(10);
  point(680, 1742.0);
  stroke(140, 0, 255);
  strokeWeight(10);
  point(700, 1742.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(720, 1742.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(740, 1742.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(820, 1722.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(840, 1722.0);
  stroke(0, 0, 255);
  strokeWeight(10);
  point(860, 1722.0);
  stroke(140, 0, 255);
  strokeWeight(10);
  point(880, 1722.0);
  stroke(255, 0, 0);
  strokeWeight(10);
  point(900, 1722.0);
  stroke(255, 102, 0);
  strokeWeight(10);
  point(920, 1722.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(940, 1722.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(960, 1722.0);
  stroke(0, 0, 0);
  strokeWeight(10);
  point(820, 1742.0);
  stroke(255, 255, 0);
  strokeWeight(10);
  point(840, 1742.0);
  stroke(255, 0, 0);
  strokeWeight(10);
  point(860, 1742.0);
  stroke(255, 102, 0);
  strokeWeight(10);
  point(880, 1742.0);
  stroke(0, 0, 255);
  strokeWeight(10);
  point(900, 1742.0);
  stroke(140, 0, 255);
  strokeWeight(10);
  point(920, 1742.0);
  stroke(0, 255, 0);
  strokeWeight(10);
  point(940, 1742.0);
  stroke(255, 255, 255);
  strokeWeight(10);
  point(960, 1742.0);

  // Draw text labels
  fill(255);
  stroke(0);
  strokeWeight(1);
  textSize(12);
  text(function_list[Math.floor(fun)], 1000, 40);
  text(Math.floor(fun), 1280, 90);
  text(function_list[Math.floor(fun)], 1000, 800);
  text(Math.floor(fun), 1280, 850);
}

function keyPressed() {
  if (key === 'a' || keyCode === 65) {
    if (fun < 34) {
      fun++;
      mySelect.selected(fun);
    }
  } else if (key === 'z' || keyCode === 90) {
    if (fun > 0) {
      fun--;
      mySelect.selected(fun);
    }
  }
}
