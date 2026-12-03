import{readdirSync as R,readFileSync as L,writeFileSync as S,mkdirSync as K}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E=x=>({e:x}),H=v=>v&&typeof v=='object'&&v.e,C='#VALUE!',T='#DIV/0!',P='#NUM!',A0='#N/A',B0='#REF!',D0='#CIRC!',E0='#NAME?',
X=/\s*(?:(\d+(\.\d+)?)|("([^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(:\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let t,p,rf;
const op=v=>t[p]&&t[p][8]==v,
bn=(n,o)=>()=>{let a=n();while(t[p]&&o.includes(t[p][8])){const x=t[p++][8];a=['b',x,a,n()]}return a},
cc=s=>[s.charCodeAt(0)-64,+s.slice(1)],
pr=()=>{const q=t[p++];if(!q)throw 0;
if(q[1]!==undefined)return['l',+q[1]];
if(q[3]!==undefined)return['l',q[3].slice(1,-1).replaceAll('""','"')];
if(q[5]!==undefined){const u=q[5].replaceAll('$','').split(':');if(u.length<2){const c=cc(u[0]);rf.push(c[1]*32+c[0]);return['r',c[0],c[1]]}const a=cc(u[0]),b=cc(u[1]),c1=Math.min(a[0],b[0]),r1=Math.min(a[1],b[1]),c2=Math.max(a[0],b[0]),r2=Math.max(a[1],b[1]);for(let i=r1;i<=r2;i++)for(let j=c1;j<=c2;j++)rf.push(i*32+j);return['g',c1,r1,c2,r2]}
if(q[7]!==undefined){const w=q[7].toUpperCase();if(op('(')){p++;const a=[];if(!op(')')){a.push(cm());while(op(',')){p++;a.push(cm())}}if(!op(')'))throw 0;p++;return['f',w,a]}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['n',w]}
const e2=cm();if(!op(')'))throw 0;p++;return e2},
un=()=>{let a=op('-')||op('+')?['u',t[p++][8],un()]:pr();while(op('%')){p++;a=['p',a]}return a},
pw=bn(un,['^']),mu=bn(pw,['*','/']),ad=bn(mu,['+','-']),ct=bn(ad,['&']),cm=bn(ct,['=','<>','<','>','<=','>=']),
pa=s=>{t=[];let m;while(m=X.exec(s))t.push(m);p=0;return cm()},
N=v=>{if(typeof v=='number')return v;if(v==null||typeof v=='boolean')return v?1:0;if(H(v))return v;const m=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?+m[1]/(m[4]?100:1):E(C)},
W=v=>typeof v=='string'?v:v==null?'':H(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15)),
B=v=>typeof v=='boolean'?v:H(v)?v:v==null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??E(C),
k=v=>typeof v=='number'?0:typeof v=='string'?1:2,
bl=(v,w)=>v==null?(typeof w=='number'?0:typeof w=='string'?'':false):v,
U=(a,b)=>{a=bl(a,b);b=bl(b,a);const r=k(a)-k(b);if(r)return r;return k(a)==1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):a<b?-1:a>b?1:0},
Y=(a,b)=>a!==null&&b!==null&&!H(a)&&!H(b)&&k(a)==k(b),
G=(v,l,t)=>{let f=-1;for(let n=0;n<l.length;n++){const x=l[n];if(!Y(x,v))continue;const o=U(x,v);if(!t&&!o)return n;if(t){if(t<0?o>=0:o<=0)f=n;else break}}return f},
F=x=>isFinite(x)?x:E(P),
Q=v=>H(v)?v:Math.trunc(v),
ar=(a,l,h)=>a.length<l||a.length>h?E(C):0;
let z,w,y;
const v=(c,r)=>{const x=z.get(r*32+c);if(x===undefined)return null;if(!Array.isArray(x))return x;if(y.has(x))return E(D0);if(x[1]===undefined)x[1]=e(x[0])??0;return x[1]},
q=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null,
A=b=>{const o=[];for(let r=b[1];r<=b[3];r++)for(let c=b[0];c<=b[2];c++)o.push(v(c,r));return o},
M=a=>{const o=[];for(const n of a){const b=q(n),vs=b?A(b):[N(e(n))];for(const x of vs){if(H(x))return x;if(!b||typeof x=='number')o.push(x)}}return o},
ag=(a,f)=>{const x=M(a);return H(x)?x:f(x)},
s=(a,l)=>{const u=ar(a,1,2);if(u)return u;const t=W(e(a[0]));if(H(t))return t;const n=a.length==2?Q(N(e(a[1]))):1;if(H(n))return n;if(n<0)return E(C);return l?t.slice(0,n):n==0?'':t.slice(-n)},
Z=(a,k)=>{const u=ar(a,1,1);if(u)return u;let n=N(e(a[0]));if(H(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(P);const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]},
FN={
SUM:a=>ag(a,x=>F(x.reduce((a,b)=>a+b,0))),
AVERAGE:a=>ag(a,x=>x.length?F(x.reduce((a,b)=>a+b,0)/x.length):E(T)),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const b=q(x);if(b){for(const v of A(b))if(typeof v=='number')n++}else{const v=e(x);n+=v===+v||typeof v=='boolean'||typeof v=='string'&&!H(N(v))?1:0}}return n},
IF:a=>{const u=ar(a,2,3);if(u)return u;const c=B(e(a[0]));if(H(c))return c;return c?e(a[1]):a.length==3?e(a[2]):false},
VLOOKUP:a=>{const u=ar(a,3,4);if(u)return u;const x=e(a[0]);if(H(x))return x;if(x==null)return E(A0);const b=q(a[1]);if(!b)return E(C);const c=Q(N(e(a[2])));if(H(c))return c;const d=a.length==4?B(e(a[3])):true;if(H(d))return d;if(c<1)return E(C);if(c>b[2]-b[0]+1)return E(B0);const k=G(x,A([b[0],b[1],b[0],b[3]]),d?1:0);return k<0?E(A0):v(b[0]+c-1,b[1]+k)},
INDEX:a=>{const u=ar(a,2,3);if(u)return u;const b=q(a[0]);if(!b)return E(C);let r=Q(N(e(a[1])));if(H(r))return r;let c=1;if(a.length==3){c=Q(N(e(a[2])));if(H(c))return c}else if(b[1]==b[3]&&b[2]>b[0]){c=r;r=1}if(r<1||c<1)return E(C);if(r>b[3]-b[1]+1||c>b[2]-b[0]+1)return E(B0);return v(b[0]+c-1,b[1]+r-1)},
MATCH:a=>{const u=ar(a,2,3);if(u)return u;const x=e(a[0]);if(H(x))return x;if(x==null)return E(A0);const b=q(a[1]);if(!b)return E(C);let t=1;if(a.length==3){t=Q(N(e(a[2])));if(H(t))return t;t=Math.sign(t)}if(b[1]!=b[3]&&b[0]!=b[2])return E(A0);const k=G(x,A(b),t);return k<0?E(A0):k+1},
CONCAT:a=>{let s='';for(const x of a){const b=q(x),vs=b?A(b):[e(x)];for(const t of vs){const u=W(t);if(H(u))return u;s+=u}}return s},
LEFT:a=>s(a,1),RIGHT:a=>s(a,0),
LEN:a=>{const u=ar(a,1,1);if(u)return u;const t=W(e(a[0]));return H(t)?t:t.length},
DATE:a=>{const w=ar(a,3,3);if(w)return w;const u=a.map(x=>Q(N(e(x))));for(const t of u)if(H(t))return t;const[y,m,d]=u;if(y<1900||y>9999)return E(P);const s=Date.UTC(y,m-1,d)/864e5+25569;return s!==s||s<61||s>2958465?E(P):s},
YEAR:a=>Z(a,0),MONTH:a=>Z(a,1),DAY:a=>Z(a,2)},
bi=(o,a,b)=>{if(o=='&'){const s=W(a),t=H(s)?s:W(b);return H(t)?t:s+t}if(o[0]=='='||o[0]=='<'||o[0]=='>'){if(H(a))return a;if(H(b))return b;const d=U(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}const x=N(a);if(H(x))return x;const y=N(b);if(H(y))return y;if(o=='/')return y==0?E(T):F(x/y);if(o=='^'){if(x==0)return y==0?E(P):y<0?E(T):0;const p=x**y;return p!=p?E(P):F(p)}return F(o=='+'?x+y:o=='-'?x-y:x*y)},
e=n=>{const k=n[0];if(k=='l')return n[1];if(k=='r')return v(n[1],n[2]);if(k=='g')return E(C);if(k=='n')return E(E0);if(k=='u'){const t=e(n[2]);if(n[1]=='+')return t;const x=N(t);return H(x)?x:-x||0}if(k=='p'){const x=N(e(n[1]));return H(x)?x:x/100}if(k=='f')return Object.hasOwn(FN,n[1])?FN[n[1]](n[2]):E(E0);return bi(n[1],e(n[2]),e(n[3]))},
f=v=>H(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':String(v||0),
r=text=>{z=new Map;w=[];for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,rr=+ref.slice(1);if(s[0]=='='){rf=[];const x=[pa(s.slice(1)),,rf];z.set(rr*32+c,x);w.push([ref,c,rr])}else z.set(rr*32+c,s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s)}
y=new Set;const cy=(o,x,s)=>{for(const k of x[2]){const u=z.get(k);if(!Array.isArray(u))continue;if(u===o)return 1;if(!s.has(u)){s.add(u);if(cy(o,u,s))return 1}}return 0};for(const x of z.values())if(Array.isArray(x)&&cy(x,x,new Set([x])))y.add(x);
return w.map(x=>x[0]+'\t'+f(v(x[1],x[2]))+'\n').join('')};
let ids=[];try{ids=R(I).sort()}catch{}
if(!ids.length){K(O+'/demo',{recursive:!0});S(O+'/demo/values.txt',r('A1\t=1+1\n'))}else for(const id of ids){const o=O+'/'+id;K(o,{recursive:!0});S(o+'/values.txt',r(L(I+'/'+id+'/workbook.txt','utf8')))}
