//CommonJS
let iota = require('./iota.js');
let { showSmile } = require('./iotb.js');

console.log(iota.data)

iota.funcA();

console.log(iota.funcB(10, 20))

showSmile();