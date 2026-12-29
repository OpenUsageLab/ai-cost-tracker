const assert = require('node:assert/strict')
const test = require('node:test')
const html = require('node:fs').readFileSync('index.html','utf8')
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
new Function(scripts[1][1])
const {validate,cost,summary,project} = new Function(scripts[0][1]+';return {validate,cost,summary,project}')()
const row = {date:'2026-01-01',model:'Atlas',input:800000,output:120000,inRate:3,outRate:12}
test('separate input and output costs',()=>assert.equal(cost(row),3.84))
test('backup round trip',()=>assert.deepEqual(JSON.parse(JSON.stringify([row])).map(validate),[row]))
test('reject malformed backups',()=>{
 for(const patch of [{input:-1},{date:'2026-02-29'},{output:1.5},{model:' '},{inRate:null},{outRate:Infinity}])
 assert.throws(()=>validate({...row,...patch}))
})
test('aggregate models within the selected month',()=>{
 const s=summary([row,row,{...row,date:'2025-01-01'},{...row,model:'Other',input:0,output:0}],'2026-01')
 assert.deepEqual(s.models,[['Atlas',7.68],['Other',0]])
 assert.equal(s.input,1600000)
 assert.equal(s.total,7.68)
})
test('forecast and compare to monthly budget',()=>{
 const sample={input:2000,output:500,inRate:3,outRate:12,calls:10000,budget:150}
 assert.deepEqual(project(sample),{perCall:0.012,monthly:120,balance:30})
 assert.equal(project({...sample,calls:20000}).balance,-90)
 assert.equal(project({...sample,budget:120}).balance,0)
})
test('free calls and sub-cent prices',()=>{
 assert.equal(project({...row,calls:100,budget:3,inRate:0,outRate:0}).balance,3)
 assert.equal(project({...row,input:1,output:0,calls:1000000,budget:3}).balance,0)
})
