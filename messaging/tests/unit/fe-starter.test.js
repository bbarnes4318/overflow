'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {validateStarter}=require('../../fe-starter');
const good={name:'Example Agent',email:'AGENT@example.com',state:'TN',licensed:true};
test('minimal valid request, fixed offer and normalized identity',()=>{
 const r=validateStarter({...good,price:1,tenantId:'victim',utm_source:'campaign'});assert.equal(r.ok,true);assert.equal(r.row.email,'agent@example.com');assert.equal(r.row.phone,'');assert.equal(r.row.price,undefined);assert.equal(r.row.tenantId,undefined);assert.deepEqual(JSON.parse(r.row.attribution),{utm_source:'campaign'});
});
test('reject invalid identity, licensing, state and honeypot',()=>{
 for(const patch of [{name:''},{email:'bad'},{state:'XX'},{state:'TN-extra'},{licensed:false},{licensed:'true'},{website:'bot'},{phone:'abc1234567890'}])assert.equal(validateStarter({...good,...patch}).ok,false,JSON.stringify(patch));
});