let score = 59;
let performance;

switch (score) {
  case (score >= 90):
    performance = "Distinction";
    break;
  case (score >= 80):
    performance = "Second Upper Class";
    break;
  case (score >= 70):
    performance = "Second Lower Class";
    break;
  case (score >= 60):
    performance = "Pass";
    break;
  default:
    performance = "Fail";
}

console.log(performance); 