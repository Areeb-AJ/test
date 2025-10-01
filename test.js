let subjects = [
  { name: "English", obtain: 86, max: 100 },
  { name: "Math",    obtain: 98, max: 100 },
  { name: "Science", obtain: 93, max: 100 }
];

let totalObtain = 0;
let totalMax = 0;

for (let subject of subjects) {
  console.log(`${subject.name}: ${subject.obtain}/${subject.max}`);
  totalObtain += subject.obtain;
  totalMax += subject.max;
}

console.log("Marks Obtain:", totalObtain, "/", totalMax);
console.log("Percentage:", (totalObtain / totalMax * 100).toFixed(2), "%");