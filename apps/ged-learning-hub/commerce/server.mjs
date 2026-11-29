import {handle as commerceHandle} from '@dbuilds/commerce-core';
export function validateGEDRecords(records){
 if(!records||Object.keys(records).length!==1||typeof records.gedPortfolio!=='string')throw Error('Invalid GED progress envelope');
 const p=JSON.parse(records.gedPortfolio);if(!p||!p.profile||typeof p.profile.code!=='string'||p.profile.code.length>36||!Array.isArray(p.attempts)||p.attempts.length>10000)throw Error('Invalid GED portfolio');
 const ids=new Set();for(const a of p.attempts){if(!a||typeof a.id!=='string'||ids.has(a.id)||typeof a.skillId!=='string'||!Number.isInteger(a.correct)||!Number.isInteger(a.total)||a.total<1||a.total>10000||a.correct<0||a.correct>a.total||!Number.isFinite(a.minutes)||a.minutes<0||a.attachments?.length)throw Error('Invalid GED evidence');ids.add(a.id);if(a.verified===true&&(a.evidenceType!=='independent'||a.supported===true))throw Error('Assisted evidence cannot verify mastery')}
 let count=0;function walk(value,depth=0){if(++count>150000||depth>24)throw Error('Portfolio too complex');if(value&&typeof value==='object')for(const [k,v]of Object.entries(value)){if(['__proto__','constructor','prototype'].includes(k))throw Error('Unsafe property');walk(v,depth+1)}}walk(p);
}
export const handle=(request,env={})=>commerceHandle(request,{...env,PRODUCT_ID:'ged-learning-hub'},{validateRecords:validateGEDRecords});
