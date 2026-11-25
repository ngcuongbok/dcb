import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {syncRequest} from '../report-sync.mjs';

test('sync accepts masked details but rejects raw keys and unexpected personal data',async()=>{
 const db=new DatabaseSync(':memory:');for(const name of ['0001_online_reports','0002_report_access','0003_report_sync_health','0004_report_chunks'])db.exec(readFileSync(new URL('../migrations/'+name+'.sql',import.meta.url),'utf8'));
 const wrapped={prepare(sql){let args=[];return {bind(...v){args=v;return this},async first(){return db.prepare(sql).get(...args)||null},async all(){return {results:db.prepare(sql).all(...args)}},async run(){return {meta:db.prepare(sql).run(...args)}}}},async batch(items){return Promise.all(items.map(x=>x.all()))}};
 const env={REPORTS_DB:wrapped,REPORT_SYNC_TOKEN:'x'.repeat(40)},id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
 const send=body=>syncRequest(new Request('https://example.com/api/report-sync',{method:'POST',headers:{Authorization:'Bearer '+env.REPORT_SYNC_TOKEN,'Content-Type':'application/json'},body:JSON.stringify(body)}),env);
 assert.equal((await send({action:'begin',snapshot_id:id,keys:1,shifts:0,staff:0})).status,200);
 const row={row_id:'a'.repeat(64),order_group:'b'.repeat(64),legacy_order:0,created_at:'2026-11-15',status:'used',booth_type:'ptb',payment_method:'cash',staff_id:'',staff_name:'',final_amount:60000,gross_amount:100000,discount_amount:40000,estimated_amount:0,product:'ptb2x6',key_hint:'P•••456',customer_name:'Khách mẫu',discount_label:'Ưu đãi',package_label:'PTB 2x6 · 1 cặp'};
 const chunk=r=>({action:'chunk',snapshot_id:id,kind:'keys',chunk_index:0,rows:[r]});
 assert.equal((await send(chunk({...row,key_hint:'P123456'}))).status,400);
 assert.equal((await send(chunk({...row,customer_phone:'0912345678'}))).status,400);
 assert.equal((await send(chunk(row))).status,200);
 db.close();
});
