const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const source = readFileSync(__dirname+'/index.html','utf8')
    .split('// ENGINE START')[1].split('// ENGINE END')[0];
const rolling=Function(source+';return rolling')();
test('complete consecutive years only, annual compounding',()=>{
    const r=rolling({2001:[10],2002:[-10],2004:[20]},[100],2);
    assert.deepEqual(r,[{start:2001,end:9900}]);
});
