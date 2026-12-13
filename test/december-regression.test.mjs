import test from 'node:test';
import assert from 'node:assert/strict';
import {reconcile} from '../src/core.js';
test('a paid invoice in a different currency cannot increment linked totals',()=>{
 const data={currency:'EUR',runs:[{id:'run',cost_cents:1}],leads:[{id:'lead'}],
             quotes:[{id:'quote',lead_id:'lead',run_id:'run',total_cents:100}],
             invoices:[{id:'invoice',quote_id:'quote',paid_cents:25,status:'paid',currency:'USD'}]};
 const r=reconcile(data);
 assert.equal(r.totals.linked_paid_cents,0);
 assert.deepEqual(r.issues,[{type:'invoice_currency_mismatch',id:'invoice'}]);
 delete data.invoices[0].currency;
 assert.equal(reconcile(data).totals.linked_paid_cents,25);
});
