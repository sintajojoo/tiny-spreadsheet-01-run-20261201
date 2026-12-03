import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
let N2=[];
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
A={e:'#VALUE!'},B={e:'#NUM!'},C={e:'#DIV/0!'},D={e:'#N/A'},F={e:'#REF!'},H={e:'#NAME?'},
X=v=>v&&typeof v=='object'&&'e'in v,
_=Math.floor,
$=x=>isFinite(x)?x:B,
N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v=='boolean')return v?1:0;let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1).trim();return s&&/^[+-]?[\d.eE]+$/.test(s)&&+s==+s?+s/(p?100:1):A},
T=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+Number(v.toPrecision(15)),
U=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:A,
K=v=>typeof v=='number'?0:typeof v=='string'?1:2,
Y=(p,q)=>{if(p===null)p=q===null?0:typeof q=='number'?0:typeof q=='string'?'':false;if(q===null)q=typeof p=='number'?0:typeof p=='string'?'':false;let x=K(p),y=K(q);if(x!=y)return x<y?-1:1;if(x==1){p=p.toLowerCase();q=q.toLowerCase();return p<q?-1:p>q?1:0}return+p<+q?-1:+p>+q?1:0},
L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||X(x)||K(x)!=K(v))continue;let o=Y(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f},
W=v=>X(v)?v:Math.trunc(v),
V=s=>[s.charCodeAt(0)-64,+s.slice(1)],
c=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s,
m=v=>X(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+v,
E0=-2209161600000,
R1=/[A-Za-z0-9_$.]/,
R2=/^[A-Z][1-9]\d{0,2}$/,
R3=/[A-Za-z$_]/,
t=s=>{let o=[],i=0,n=s.length;while(i<n){let c=s[i];if(c==' '){i++;continue}if(c>='0'&&c<='9'){let j=i;while(j<n&&s[j]>='0'&&s[j]<='9')j++;if(s[j]=='.'){j++;while(j<n&&s[j]>='0'&&s[j]<='9')j++}o.push(['n',+s.slice(i,j)]);i=j;continue}if(c=='"'){let j=i+1,w='';while(j<n){if(s[j]=='"'){if(s[j+1]=='"'){w+='"';j+=2}else break}else{w+=s[j];j++}}o.push(['s',w]);i=j+1;continue}if(R3.test(c)){let j=i;while(j<n&&R1.test(s[j]))j++;let w=s.slice(i,j),u=w.replace(/\$/g,'');if(R2.test(u)&&s[j]!='('){let k=j;while(k<n&&s[k]==' ')k++;if(s[k]==':'){let a=k+1;while(a<n&&s[a]==' ')a++;let l=a;while(l<n&&R1.test(s[l]))l++;let v=s.slice(a,l).replace(/\$/g,'');if(R2.test(v)){o.push(['g',u+':'+v]);i=l;continue}}o.push(['r',u]);i=j;continue}o.push(['w',u.toUpperCase()]);i=j;continue}if((c=='<'||c=='>')&&(s[i+1]=='='||c=='<'&&s[i+1]=='>')){o.push(['o',c+s[i+1]]);i+=2;continue}o.push(['o',c]);i++}return o},
p=s=>{let z=t(s),i=0;N2=[];const o=v=>i<z.length&&z[i][0]=='o'&&z[i][1]==v,e=v=>{if(!o(v))throw 0;i++},b=(n,q)=>()=>{let x=n();while(i<z.length&&z[i][0]=='o'&&q.includes(z[i][1])){let w=z[i++][1];x=['b',w,x,n()]}return x},r=()=>{let k=z[i++];if(!k)throw 0;if(k[0]=='n'||k[0]=='s')return['l',k[1]];if(k[0]=='r'){let q=V(k[1]),n=['r',q[0],q[1]];N2.push(n);return n}if(k[0]=='g'){let[a,c]=k[1].split(':'),n=V(a),w=V(c),r=['R',Math.min(n[0],w[0]),Math.min(n[1],w[1]),Math.max(n[0],w[0]),Math.max(n[1],w[1])];N2.push(r);return r}if(k[0]=='w'){if(o('(')){i++;let a=[];if(!o(')')){a.push(d());while(o(',')){i++;a.push(d())}}e(')');return['f',k[1],a]}if(k[1]=='TRUE')return['l',true];if(k[1]=='FALSE')return['l',false];return['n',k[1]]}if(k[1]=='('){let a=d();e(')');return a}throw 0},u=()=>{if(o('-')||o('+')){let k=z[i++][1];return['u',k,u()]}return r()},y=()=>{let x=u();while(o('%')){i++;x=['p',x]}return x},w=b(y,['^']),v=b(w,['*','/']),x=b(v,['+','-']),q=b(x,['&']),d=b(q,['=','<>','<','>','<=','>=']),a=d();if(i<z.length)throw 0;return a},
h=s=>{
let at={},f=[],g=new Set();
for(let l of s.split('\n')){if(!l)continue;let i=l.indexOf('\t'),z={c:l.charCodeAt(0)-64,r:+l.slice(1,i),q:l.slice(0,i),f:l[i+1]=='='};if(z.f){z.a=p(l.slice(i+2));z.d=N2;f.push(z)}else z.v=c(l.slice(i+1));at[z.r*32+z.c]=z}
for(let z of f){let s=new Set();for(let n of z.d){if(n[0]=='r'){let x=at[n[2]*32+n[1]];if(x&&x.f)s.add(x)}else for(let x of f)if(x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4])s.add(x)}z.e=[...s]}
for(let z of f){let s=new Set(),e=[...z.e];while(e.length){let n=e.pop();if(n===z){g.add(z);break}if(s.has(n))continue;s.add(n);for(let x of n.e)e.push(x)}}
const V=(a,b)=>{let z=at[b*32+a];if(!z)return null;if(!z.f)return z.v;if(g.has(z))return{e:'#CIRC!'};if(z.m===undefined)z.m=e(z.a)??0;return z.m},
R=n=>n[0]=='R'?[n[1],n[2],n[3],n[4]]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null,
O=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o},
M=a=>{let o=[];for(let x of a){let q=R(x);if(q){for(let v of O(q)){if(X(v))return v;if(typeof v=='number')o.push(v)}}else{let v=N(e(x));if(X(v))return v;o.push(v)}}return o},
z2=(a,f)=>{let x=M(a);return X(x)?x:f(x)},
I=(a,k)=>{if(a.length!=1)return A;let n=N(e(a[0]));if(X(n))return n;n=_(n);if(n<61||n>2958465)return B;let d=new Date(E0+n*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()},
S=(a,l)=>{if(a.length<1||a.length>2)return A;let w=T(e(a[0]));if(X(w))return w;let n=a.length==2?W(N(e(a[1]))):1;if(X(n))return n;if(n<0)return A;return l?w.slice(0,n):n==0?'':w.slice(-n)},
E={
SUM:a=>z2(a,x=>$(x.reduce((p,q)=>p+q,0))),
AVERAGE:a=>z2(a,x=>x.length?$(x.reduce((p,q)=>p+q)/x.length):C),
MIN:a=>z2(a,x=>x.length?Math.min(...x):0),
MAX:a=>z2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(let x of a){let q=R(x);if(q){for(let v of O(q))if(typeof v=='number')n++}else{let v=e(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!X(N(v))?1:0}}return n},
IF:a=>{if(a.length<2||a.length>3)return A;let w=U(e(a[0]));if(X(w))return w;return w?e(a[1]):a.length==3?e(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return A;let v=e(a[0]);if(X(v))return v;if(v===null)return D;let q=R(a[1]);if(!q)return A;let w=W(N(e(a[2])));if(X(w))return w;let y=a.length==4?U(e(a[3])):true;if(X(y))return y;if(w<1)return A;if(w>q[2]-q[0]+1)return F;let k=L(v,O([q[0],q[1],q[0],q[3]]),y?1:0);return k<0?D:V(q[0]+w-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return A;let q=R(a[0]);if(!q)return A;let r=W(N(e(a[1])));if(X(r))return r;let w=1;if(a.length==3){w=W(N(e(a[2])));if(X(w))return w}else if(q[1]==q[3]&&q[2]>q[0]){w=r;r=1}if(r<1||w<1)return A;if(r>q[3]-q[1]+1||w>q[2]-q[0]+1)return F;return V(q[0]+w-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return A;let v=e(a[0]);if(X(v))return v;if(v===null)return D;let q=R(a[1]);if(!q)return A;let w=1;if(a.length==3){w=W(N(e(a[2])));if(X(w))return w;w=Math.sign(w)}if(q[1]!=q[3]&&q[0]!=q[2])return D;let k=L(v,O(q),w);return k<0?D:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=R(x);for(let v of q?O(q):[e(x)]){let w=T(v);if(X(w))return w;s+=w}}return s},
LEFT:a=>S(a,true),
RIGHT:a=>S(a,false),
LEN:a=>{if(a.length!=1)return A;let w=T(e(a[0]));return X(w)?w:w.length},
DATE:a=>{if(a.length!=3)return A;let o=[];for(let x of a){let y=W(N(e(x)));if(X(y))return y;o.push(y)}let y=o[0],n=o[1],w=o[2];if(y<1900||y>9999)return B;let s=(Date.UTC(y,n-1,1)-E0)/864e5+w-1;return s<61||s>2958465||s!=s?B:s},
YEAR:a=>I(a,0),
MONTH:a=>I(a,1),
DAY:a=>I(a,2)};
function e(n){switch(n[0]){case'l':return n[1];case'r':return V(n[1],n[2]);case'R':return A;case'n':return H;case'u':{let v=e(n[2]);if(n[1]=='+')return v;let x=N(v);return X(x)?x:-x||0}case'p':{let x=N(e(n[1]));return X(x)?x:x/100}case'f':{let q=E[n[1]];return q?q(n[2]):H}case'b':return j(n[1],n[2],n[3])}}
function j(o,a,b){let x=e(a);if(o=='&'){let s=T(x);if(X(s))return s;let w=T(e(b));return X(w)?w:s+w}if('=<>'.includes(o[0])){if(X(x))return x;let y=e(b);if(X(y))return y;let d=Y(x,y);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}let u=N(x);if(X(u))return u;let w=N(e(b));if(X(w))return w;if(o!='^')return o=='+'?$(u+w):o=='-'?$(u-w):o=='*'?$(u*w):w==0?C:$(u/w);if(u==0&&w==0)return B;if(u==0&&w<0)return C;let v=u**w;return v!=v?B:$(v)}
return f.map(z=>z.q+'\t'+m(V(z.c,z.r))).join('\n')+'\n'};
for(let s of readdirSync(I)){mkdirSync(O+'/'+s,{recursive:true});writeFileSync(O+'/'+s+'/values.txt',h(readFileSync(I+'/'+s+'/workbook.txt','utf8')))}
