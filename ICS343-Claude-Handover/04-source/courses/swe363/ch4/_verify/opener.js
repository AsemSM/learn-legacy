function findAverage(scores){let sum=0;scores.forEach(function(score){sum+=score});return sum/scores.length}
console.log(findAverage([90,85,71,93]), findAverage(["90","85","71","93"]), findAverage([]), findAverage([60,"cat",70]), findAverage([90,-85,71,93]));
function grade(score){let g; if(score>=60)g="D"; else if(score>=90)g="A"; else g="F"; return g}
console.log(grade(95));
let fee=30; if (fee > 100) console.log("a"); console.log("b");
let x = 0; if (x = 0) console.log("zero"); else console.log("not");
console.log([79,85,60,93].sort(), ["100","95","9"].sort(), [100,95,9].sort((a,b)=>a-b));
let scores=["90","85"]; console.log(scores.map(Number), scores.map(s=>parseInt(s)));
