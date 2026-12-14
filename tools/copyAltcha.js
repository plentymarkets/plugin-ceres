var fs = require('fs');
var path = require('path');

var source = path.resolve(__dirname, '../node_modules/altcha/dist/main/altcha.min.js');
var target = path.resolve(__dirname, '../resources/js/dist/altcha.min.js');

fs.copyFileSync(source, target);
