// Chạy: node check.js. Kiểm tra dữ liệu: số lượng, định dạng, đáp án trùng, trích dẫn trong lời giải.
const fs=require('fs'),path=require('path');
const src=['vocab','ipa','grammar','practice','more','plan'].map(f=>fs.readFileSync(path.join(__dirname,f+'.js'),'utf8')).join('\n');
const g=new Function(src+';return{VOCAB_RAW,IPA,GRAMMAR,P1,P2,P3,P4,P6,P7,DICT,G2,PARA,PAIRS,PLAN}')();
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
console.log(`${w} từ, ${t} chủ đề, ${total} câu hỏi, ${g.PLAN.length} ngày. ${bad?bad+' lỗi':'Không có lỗi.'}`);process.exit(bad?1:0);
