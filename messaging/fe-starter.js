'use strict';
// This is an activation request, never a payment or a tenant grant.
const STATES=new Set('AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' '));
const UTM_KEYS=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
function validateStarter(body){
  if(!body||typeof body!=='object'||Array.isArray(body))return {ok:false,error:'Invalid request'};
  const clean=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
  const row={name:clean(body.name,120),email:clean(body.email,254).toLowerCase(),state:clean(body.state,2).toUpperCase(),phone:clean(body.phone,30),attribution:JSON.stringify(Object.fromEntries(UTM_KEYS.map(k=>[k,clean(body[k],200)]).filter(([,v])=>v)))};
  if(clean(body.website,200))return {ok:false,error:'Invalid request'};
  if(!row.name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email))return {ok:false,error:'Enter your name and a valid email address.'};
  if(typeof body.state!=='string'||body.state.trim().length!==2||!STATES.has(row.state))return {ok:false,error:'Select your primary licensed state.'};
  if(row.phone&&!/^\+?[\d\s().-]+$/.test(row.phone)||row.phone&&row.phone.replace(/\D/g,'').length<10)return {ok:false,error:'Enter a valid phone number or leave it blank.'};
  if(body.licensed!==true)return {ok:false,error:'Confirm that you are a licensed producer or authorized agency representative.'};
  return {ok:true,row};
}
module.exports={validateStarter};