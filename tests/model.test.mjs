import test from 'node:test';
import assert from 'node:assert/strict';
import {add, decode} from '../site/model.mjs';
test('trim without interpreting markup',()=>{
 const cards=[]; add(cards,'  '); add(cards,'  <b>x</b>  ');
 assert.deepEqual(cards,[{text:'<b>x</b>',done:false}]);
});
test('reject malformed or invalid records',()=>{
 for(const data of ['{','{}','[null]','[{"text":"x","done":1}]']) assert.throws(()=>decode(data));
});
