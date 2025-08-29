function trial(n) {
    console.log(n);
    trial(n - 1);  // Never stops calling itself!
}

trial(5);
// Output: 5, 4, 3, 2, 1, 0, -1, -2, -3...
// Eventually: "RangeError: Maximum call stack size exceeded"
