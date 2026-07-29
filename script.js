const homeScoreEl = document.getElementById("home-score");
const visitorScoreEl = document.getElementById("visitor-score");
let homeScore = 0;
let visitorScore = 0;

function add3Points() {
  homeScore += 3;
  visitorScore += 3;
  homeScoreEl.textContent = homeScore;
}

function add2Points() {
  homeScore += 2;
  homeScoreEl.textContent = homeScore;
}

function add1Points() {
  homeScore += 1;
  homeScoreEl.textContent = homeScore;
}

//Visitor Score
function add3PointsVis() {
  visitorScore += 3;
  visitorScoreEl.textContent = visitorScore;
}

function add2PointsVis() {
  visitorScore += 2;
  visitorScoreEl.textContent = visitorScore;
}

function add1PointsVis() {
  visitorScore += 1;
  visitorScoreEl.textContent = visitorScore;
}
