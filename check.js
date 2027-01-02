// Chạy: node check.js. Kiểm tra dữ liệu: số lượng, định dạng, đáp án trùng, trích dẫn trong lời giải.
const fs=require('fs'),path=require('path');
const src=['vocab','dict','ipa','grammar','basic','trans','explain','daily','listen','apply','practice','more','plan'].map(f=>fs.readFileSync(path.join(__dirname,f+'.js'),'utf8')).join('\n');
const g=new Function(src+';return{APPLY,SETQ,SENT,P1G,P2V,P3V,P4V,DICTV,DEEP,BVN,GVN,BASIC,TRANS,DICT_NGSL,DICT_TSL,DICT_MORE,IRREG,VOCAB_RAW,IPA,GRAMMAR,P1,P2,P3,P4,P6,P7,DICT,G2,PARA,PAIRS,PLAN}')();
let bad=0,total=0;const fail=(...a)=>{bad++;console.log('LỖI',...a)};
const norm=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const q=(name,text,n,body)=>text.trim().split('\n').forEach((l,i)=>{total++;const p=l.split('|'),o=p.slice(1,-1);
 if(p.length!==n)fail(name,i+1,'sai số cột',l);if(new Set(o.map(x=>x.toLowerCase())).size!==o.length)fail(name,i+1,'đáp án trùng',l);if(p.some(x=>!x.trim()))fail(name,i+1,'ô trống',l);
 if(body!=null)for(const m of p.at(-1).matchAll(/"([^"]+)"/g))for(const part of m[1].split('...'))if(!norm(body+' '+l.split('|').slice(0,-1).join(' ')).includes(norm(part)))fail(name,i+1,'trích dẫn không có trong bài:',m[1]);});
if(g.G2.length!==g.GRAMMAR.length)fail('số bài ngữ pháp',g.G2.length,g.GRAMMAR.length);
g.GRAMMAR.forEach((x,i)=>{const t=x.q.trim()+'\n'+g.G2[i];q('Ngữ pháp '+(i+1),t,6);const L=t.split('\n');if(L.length!==12)fail('Ngữ pháp',i+1,L.length,'câu');L.forEach(l=>{if((l.match(/-------/g)||[]).length!==1)fail('chỗ trống',l)});if(new Set(L.map(l=>l.split('|')[0])).size!==12)fail('câu lặp',i+1);});
g.P1.forEach((x,i)=>q('Part 1-'+(i+1),x.q,6));g.P2.forEach((x,i)=>{q('Part 2-'+(i+1),x.q,5);if(x.ty==null)fail('thiếu loại',i)});
for(const[k,n]of[['P3',3],['P4',3],['P6',4],['P7',0]])g[k].forEach((x,i)=>{q(k+'-'+(i+1),x.q,6,x.s+' '+(x.g||''));const c=x.q.trim().split('\n').length;if(n&&c!==n)fail(k,i+1,c,'câu')});
const seen=new Set();let w=0,t=0;for(const l of g.VOCAB_RAW.trim().split('\n')){if(l[0]==='#'){t++;continue}w++;const p=l.split('|');if(p.length!==4)fail('từ',l);if(seen.has(p[0]))fail('từ trùng',p[0]);seen.add(p[0]);if(!g.IPA[p[0]])fail('thiếu phiên âm',p[0]);if(!new RegExp('\\b'+p[0]+'(s|es|d|ed|ing)?\\b','i').test(p[3]))fail('cụm không chứa từ',l)}
if(g.PLAN.length!==60)fail('số ngày',g.PLAN.length);if(w!==t*20)fail('số từ',w,t);
[g.PARA,g.PAIRS].forEach(x=>{const r=x.trim().split('\n').map(l=>l.split('|'));r.forEach(a=>{if(a.length!==2||a[0]===a[1])fail('cặp',a)});if(new Set(r.map(a=>a[1])).size!==r.length)fail('cặp trùng vế phải')});
let bx=0,unit=0;g.BASIC.forEach((b,i)=>{const[a,z]=b.u.split('-').map(Number);if(a!==unit+1)fail('bỏ sót unit trước bài',i+1);unit=z||a;if(!g.GRAMMAR[b.g-1])fail('bài Part 5 không có',i+1);
 const x=b.x.trim().split('\n'),d=b.d.trim().split('\n');if(x.length!==8||d.length!==4)fail('số câu bài cơ bản',i+1);x.forEach(l=>{const p=l.split('|');if(p.length!==3||(p[0].match(/___/g)||[]).length!==1||p.some(y=>!y.trim()))fail('câu điền',i+1,l)});d.forEach(l=>{if(l.split('|').length!==2)fail('câu dịch',i+1,l)});bx+=12;});
if(unit!==115)fail('chưa phủ hết unit',unit);if(g.TRANS.length!==t)fail('số bộ dịch',g.TRANS.length);g.TRANS.forEach((x,i)=>{const r=x.s.trim().split('\n');if(r.length!==5||x.p.length!==2||r.some(l=>l.split('|').length!==2))fail('bộ dịch',i+1)});
console.log(`${g.BASIC.length} bài ngữ pháp cơ bản, ${bx} câu điền và dịch. ${g.TRANS.length} bộ dịch câu và đoạn.`);
if(g.DEEP.length!==g.BASIC.length||g.DEEP.some(d=>d.e.trim().split('\n').length!==5||d.w.trim().split('\n').some(l=>l.split('|').length!==3)))fail('phần giảng kỹ');
if(g.BVN.length!==g.BASIC.length||g.BVN.some(x=>x.split('|').length!==8))fail('bản dịch bài cơ bản');
if(g.GVN.length!==g.GRAMMAR.length||g.GVN.some(x=>x.split('|').length!==12))fail('bản dịch bài Part 5');
if(g.APPLY.length!==g.BASIC.length||g.SETQ.length!==g.BASIC.length||g.APPLY.some(s=>s.split('\n').length!==10||s.split('\n').some(l=>l.split('|').length!==3||![2,4].includes((l.split('|')[0].match(/\*/g)||[]).length))))fail('câu áp dụng ngữ pháp');
const nl=s=>s.trim().split('\n').length;
if(g.SENT.length!==40||g.SENT.some(s=>s.split('\n').length!==8||s.split('\n').some(l=>(l.match(/\*[^*]+\*/g)||[]).length!==1||l.split('|').length!==2)))fail('câu luyện theo ngày');
g.P1.forEach((x,i)=>{if(nl(x.q)!==nl(g.P1G[i]))fail('ngữ pháp Part 1',i+1)});
g.P2.forEach((x,i)=>{if(nl(x.q)!==nl(g.P2V[i])||g.P2V[i].split('\n').some(l=>l.split('|').length!==5))fail('bản dịch Part 2',i+1)});
g.P3.forEach((x,i)=>{const v=g.P3V[i];if(!v||nl(x.s)!==nl(v.v)||nl(v.q)!==3||nl(v.n)!==3)fail('bản dịch Part 3',i+1)});
g.P4.forEach((x,i)=>{const v=g.P4V[i];if(!v||nl(v.q)!==3||nl(v.n)!==3)fail('bản dịch Part 4',i+1)});
g.DICT.forEach((x,i)=>{if(x.s.length!==g.DICTV[i].split('|').length)fail('bản dịch chép chính tả',i+1)});
const core=seen.size,all=new Set(seen);for(const k of['DICT_NGSL','DICT_TSL','DICT_MORE'])for(const x of g[k].split(';')){const i=x.indexOf(':'),a=x.slice(0,i),v=x.slice(i+1);if(i<1||!v.trim())fail('từ điển',x);if(all.has(a))fail('từ điển trùng',a);all.add(a);if(!g.IPA[a])fail('thiếu phiên âm',a);}
if(g.DICT_NGSL.split(';').length!==2316||g.DICT_TSL.split(';').length!==1007)fail('số từ nền thay đổi, tiến độ đã lưu sẽ lệch');
for(const x of g.IRREG.split(';'))if(!all.has(x.split('>')[1]))fail('dạng bất quy tắc trỏ sai',x);
console.log(`Từ điển ${all.size} từ.`);
console.log(`${w} từ, ${t} chủ đề, ${total} câu hỏi, ${g.PLAN.length} ngày. ${bad?bad+' lỗi':'Không có lỗi.'}`);process.exit(bad?1:0);
