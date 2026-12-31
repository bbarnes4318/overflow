import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const {register,DEMO_OPTIONS}=createRequire(import.meta.url)('../messaging/demo.js');
test('product inquiry is persisted and sent through existing notification adapter',async()=>{
 const prev=process.env.DEMO_REQUEST_EMAIL;
 process.env.DEMO_REQUEST_EMAIL='qa@example.invalid';
 try{
  let handler, stored, sent, result;
  register({post(path,fn){assert.equal(path,'/api/demo-request');handler=fn;}},{
   db:{insertDemoRequest(row){stored=row;return 42;}},
   mail:{async sendMail(message){sent=message;}},
   clientIp:()=> 'local-test',
   fail(){assert.fail('handler unexpectedly failed');}
  });
  const notes='Product inquiry: NetEnroll Quote\n\nPlease call in the morning.';
  handler({body:{...Object.fromEntries(Object.entries(DEMO_OPTIONS).map(([k,v])=>[k,v[0]])),name:'QA',agency:'QA',email:'qa@example.invalid',phone:'5555550100',notes}},{
   status(code){assert.fail('Unexpected HTTP '+code);},json(body){result=body;}
  });
  assert.deepEqual(result,{ok:true,reference:'NE-1042'});
  assert.equal(stored.notes,notes);assert.equal(sent.to,'qa@example.invalid');assert.ok(sent.text.includes(notes));
 }finally{
  if(prev===undefined) delete process.env.DEMO_REQUEST_EMAIL;else process.env.DEMO_REQUEST_EMAIL=prev;
 }
});
