// Personal numbers from roll number FA24-BCS-022
const N = 22;

module.exports = {
  N,
  P: (N % 5) + 8, // products to seed = 10
  Q: (N % 5) + 3, // max quantity of one product = 5
  T: N * 100, // free shipping from Rs. 2200
};
