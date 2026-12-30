const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const scripts=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
assert.equal(scripts.length,2)
new Function(scripts[1][1])
const spectrum=new Function(scripts[0][1]+';return spectrum')()
for(const rate of [44100,48000])for(const k of [10,75,143,550,1000]){
 const data=Float32Array.from({length:4096},(_,i)=>.5*Math.sin(2*Math.PI*i*k/4096))
 const result=spectrum(data,2048,rate)
 assert.equal(result.peak,k*rate/4096)
 assert.ok(Math.abs(result.bins[k]+6.0206)<.001)
}
assert.equal(spectrum(new Float32Array(12),0,44100).peak,null)
console.log('Passed 10 synthetic signals and silence')

