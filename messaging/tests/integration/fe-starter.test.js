'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {startServer}=require('../helpers/testserver');
let srv;
test.before(async()=>{srv=await startServer({label:'fe-starter',env:{FE_STARTER_REQUEST_EMAIL:'',RECRUITING_INQUIRY_EMAIL:''}});});
test.after(async()=>{if(srv)await srv.stop();});
const valid={name:'Example Agent',email:'example@example.com',state:'TN',licensed:true,utm_source:'email'};
test('public request persists once and does not disclose identity or grant access',async()=>{
 for(let i=0;i<2;i++){const r=await srv.post('/api/fe-starter-request',valid,{auth:false});assert.equal(r.status,200,r.text);assert.deepEqual(r.json,{ok:true});}
 assert.equal((await srv.get('/api/fe-starter-requests',{auth:false})).status,401);
 await srv.loginSuperadmin();
 const rows=await srv.get('/api/fe-starter-requests');assert.equal(rows.status,200,rows.text);assert.equal(rows.json.length,1);assert.equal(rows.json[0].status,'NEW');assert.equal(rows.json[0].email,valid.email);assert.equal(JSON.parse(rows.json[0].attribution).utm_source,'email');
 assert.equal((await srv.patch('/api/fe-starter-requests/'+rows.json[0].id,{status:'PAID'})).status,400);
 assert.equal((await srv.patch('/api/fe-starter-requests/'+rows.json[0].id,{status:'IN_REVIEW'})).status,200);
});
test('tenant owners cannot read platform order requests',async()=>{
 const login=await srv.signup('test-owner','test-password-123');assert.equal(login.status,200,login.text);
 assert.equal((await srv.get('/api/fe-starter-requests')).status,403);
 assert.equal((await srv.patch('/api/fe-starter-requests/1',{status:'CLOSED'})).status,403);
});