const $=s=>document.querySelector(s),B=$('#board'),c=B.getContext('2d'),C=$('#chart'),g=C.getContext('2d'),nav=$('nav'),alg=['DFS','BFS','UCS','A*','A* ngược'],names=['Tìm kiếm','Đa tác tử','Học tăng cường','Học máy','Mở rộng'],titles=['Tìm đường trong mê cung','Thu thập sao và tránh đối thủ','Học đường đi trong Gridworld','Nhận dạng chữ số viết tay','Tìm đường trên lưới có trọng số'],tips=['Chọn một ô trống để đổi đích. Theo dõi thứ tự duyệt và đường đi sau khi tìm thấy đích.','Tác tử xanh chọn nước đi trước. Đối thủ đỏ di chuyển ngẫu nhiên sau mỗi lượt.','Theo dõi cách phần thưởng thay đổi giá trị của từng hành động qua nhiều lượt học.','Vẽ một chữ số từ 0 đến 9 vào khung tối. Mạng MLP dự đoán ngay trên thiết bị.','Chọn kích thước và seed. Nhấn vào hàng hoặc cột biểu đồ để xem lại từng thuật toán.']
let tab,n,w,h,G,start,end,idx,clock,frame,runs,S,P,E,stars,turn,nodes,state,Q,V,ep,steps,rew,metric=2,pen=false
const put=(id,s)=>$('#'+id).textContent=s,options=(id,arr)=>'<select id="'+id+'" aria-label="'+id+'">'+arr.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select>',val=id=>+$('#'+id).value
function stop(){clearTimeout(clock);clock=null;put('play','▶ Chạy')}
function openTab(i){
 stop();tab=i;nav.innerHTML=names.map((x,j)=>'<button class="'+(j===i?'active':'')+'" onclick="openTab('+j+')">'+['01','02','03','05','+'][j]+' · '+x+'</button>').join('')
 put('tag',['PROJECT 1','PROJECT 2','PROJECT 3','PROJECT 5','THÍ NGHIỆM'][i]);put('title1',titles[i]);put('desc',tips[i])
 $('#choices').innerHTML=[options('method',alg.slice(0,4)),options('method',['Minimax','Alpha-Beta','Expectimax'])+options('depth',['Sâu 1','Sâu 2','Sâu 3','Sâu 4']),options('mode',['Q-Learning','Chính sách tối ưu'])+options('eps',['ε = 0,1','ε = 0,3','ε = 0,5']),'<button onclick="init()">Xóa nét vẽ</button>',options('method',alg)+options('size',['31 × 31','61 × 61','91 × 91'])+options('seed',[188,189,190,191,192].map(x=>'Seed '+x))][i]
 if(i===1)$('#depth').value=2
 if(i===0||i===4)$('#method').value=3
 if(i===4)$('#method').onchange=selectRun
 for(let el of document.querySelectorAll('#choices select'))if(!el.onchange)el.onchange=init
 $('#controls').hidden=i===3;C.hidden=false;C.style.display=[1,2].includes(i)?'none':'block'
 put('legend',['🟢 Xuất phát　🟠 Đích　🟦 Đã duyệt　🟡 Đường đi','● Xanh ngọc · tác tử　◆ Đỏ · đối thủ　★ Vàng · mục tiêu','Q trên, phải, dưới, trái theo vị trí trong ô · Mũi tên chỉ hành động tốt nhất','Ảnh được căn giữa và thu về 28 × 28 pixel trước khi dự đoán.','Ô tối là vật cản · Ô càng cam chi phí càng cao · Đường vàng là lời giải'][i])
 put('head',['Tiến trình tìm kiếm','Trạng thái ván','Tiến trình học','Dự đoán của MLP','Tiến trình tìm kiếm'][i]);init()
}
function init(){
 stop();$('#results').innerHTML='';put('stats','');B.style.maxWidth=tab===3?'380px':'100%';B.width=840;B.height=tab===3||tab===4?840:540
 frame=0;state='';turn=nodes=0
 if(tab===3){pen=false;put('stats','Đang chờ nét vẽ…');put('note','Độ chính xác trên 5.000 ảnh validation MNIST qua 12 epoch.');plot(acc,acc.map((_,i)=>i+1),94);return}
 w=[25,11,5,0,0][tab];h=[15,7,4,0,0][tab]
 if(tab===4){w=h=[31,61,91][val('size')];G=Array.from(maps[val('size')*5+val('seed')],Number)}
 else if(tab===0){
 G=Array(w*h).fill(0);let stack=[w+1],r=188;G[w+1]=1
 while(stack.length){let a=stack.at(-1),b=around(a).map(x=>2*x-a).filter(x=>x>w&&x<w*(h-1)&&x%w>0&&x%w<w-1&&!G[x]);if(!b.length){stack.pop();continue}let t=b[(r=r*16807%2147483647)%b.length];G[t]=G[(a+t)/2]=1;stack.push(t)}
 for(let a=2*w+2;a<w*(h-2);a+=7)if(a%w&&a%w<w-1)G[a]=1
 }else if(tab===1){G=Array.from('11111111111'+'10110110101'+'11111111111'+'11001010011'+'11111111111'+'10101110101'+'11111111111',Number);P=0;E=76;stars=[10,66,38,24,52];put('note','Minimax và Alpha-Beta giả định đối thủ chọn tình huống xấu nhất. Expectimax lấy trung bình các nước đi có thể.')}
 else{G=Array(20).fill(1);G[6]=G[11]=0;P=15;ep=steps=0;Q=G.map(()=>[0,0,0,0]);V=G.map(()=>0);for(let k=0;k<40;k++)V=G.map((_,a)=>terminal(a)||!G[a]?0:Math.max(...moves(a).map(b=>reward(b)+.9*V[b])));put('note','Đích +1 · Bẫy −1 · Mỗi bước −0,04. γ = 0,9 và α = 0,4. Chế độ tối ưu tính bằng Value Iteration với chuyển động xác định.')}
 start=tab===4?0:w+1;end=G.length-1-start
 if(tab===0){window.reachable=new Set([start]);for(let a of reachable)moves(a).forEach(b=>reachable.add(b));G=G.map((v,i)=>reachable.has(i)?v:0)}if(tab===0||tab===4)compare();else draw()
}
function around(a){return [a%w<w-1?a+1:-1,a+w<G.length?a+w:-1,a%w?a-1:-1,a>=w?a-w:-1].filter(x=>x>=0)}
const moves=a=>around(a).filter(x=>G[x]),dist=(a,b)=>Math.abs(a%w-b%w)+Math.abs(Math.floor(a/w)-Math.floor(b/w))
function solve(k){
 let tm=performance.now(),seq=0
 function search(reverse,D){
 let q=[],p=0,d=[],seen=[],order=[],root=reverse?end:start
 d[root]=0
 const less=(a,b)=>a[3]<b[3]||a[3]===b[3]&&a[4]<b[4],heap=k>=2
 function push(x){let i=q.length;q.push(x);if(heap)while(i){let j=(i-1)>>1;if(!less(x,q[j]))break;q[i]=q[j];q[j]=x;i=j}}
 function pop(){if(!heap)return k?q[p++]:q.pop();let a=q[0],x=q.pop();if(q.length){let i=0;q[0]=x;while(2*i+1<q.length){let j=2*i+1;if(q[j+1]&&less(q[j+1],q[j]))j++;if(!less(q[j],x))break;q[i]=q[j];q[j]=x;i=j}}return a}
 push([root,0,null,0,seq++])
 while(q.length>p){let item=pop(),[a,cost]=item;if(seen[a]||heap&&cost!==d[a])continue
 if(!reverse&&a===end){let path=[];while(item){path.push(item[0]);item=item[2]}return {path,cost,order}}
 seen[a]=1;order.push(a)
 for(let b of moves(a)){let t=cost+G[reverse?a:b];if(seen[b]||heap&&d[b]<=t)continue;d[b]=t;push([b,t,item,t+(reverse?0:k===3?dist(b,end):D?D[b]:0),seq++])}}
 return d}
 let D=k===4?search(true):null,R=search(false,D);R.ms=performance.now()-tm;return R
}
function compare(){runs=alg.slice(0,tab===4?5:4).map((_,k)=>solve(k));selectRun()}
function selectRun(){stop();idx=val('method');S=runs[idx];frame=0;put('note','So sánh trọn lượt chạy trên trình duyệt. '+(tab===4?'A* ngược tính cả thời gian Dijkstra ngược, số nút chỉ tính lượt đi.':'A* dùng khoảng cách Manhattan.'));table();draw()}
function table(){
 $('#results').innerHTML='<table><tr><th>Cách</th><th>Bước</th><th>Phí</th><th>Nút</th><th>ms</th></tr>'+runs.map((r,i)=>'<tr data-i="'+i+'" class="'+(idx===i?'on':'')+'"><td>'+alg[i]+'</td><td>'+(r.path.length-1)+'</td><td>'+r.cost+'</td><td>'+r.order.length+'</td><td>'+r.ms.toFixed(2)+'</td></tr>').join('')+'</table><br>'+options('metric',['Số bước','Chi phí','Nút mở rộng','Thời gian (ms)'])
 $('#metric').value=metric;$('#metric').onchange=()=>{metric=val('metric');table()}
 document.querySelectorAll('tr[data-i]').forEach(t=>t.onclick=()=>pick(+t.dataset.i))
 plot(runs.map(r=>[r.path.length-1,r.cost,r.order.length,+r.ms.toFixed(2)][metric]),alg,0)
}
function pick(i){if(i>=0&&i<runs.length){$('#method').value=i;selectRun()}}
C.onclick=e=>{if(tab!==3)pick(Math.floor(e.offsetX/C.clientWidth*runs.length))}
function plot(A,L,min){g.clearRect(0,0,560,260);let dx=560/A.length;A.forEach((v,i)=>{let y=(v-min)*170/(Math.max(...A)-min||1);g.fillStyle=tab===3||i===idx?'#098573':'#80a4dc';g.fillRect(dx*(i+.18),211-y,dx*.64,y);g.fillStyle='#223b5a';g.textAlign='center';g.font='20px Arial';g.fillText(L[i],dx*(i+.5),242);g.fillText(v,dx*(i+.5),201-y,dx-3)})}
const terminal=a=>a===4||a===9,reward=a=>a===4?1:a===9?-1:-.04
function values(a){return [a-w,a+1,a+w,a-1].map((b,j)=>moves(a).includes(b)?val('mode')?reward(b)+.9*V[b]:Q[a][j]:-Infinity)}
function learn(){
 let v=values(P),j=v.indexOf(Math.max(...v))
 if(!val('mode')&&Math.random()<.1+.2*val('eps')){let ar=v.map((x,i)=>i).filter(i=>isFinite(v[i]));j=ar[Math.floor(Math.random()*ar.length)]}
 let b=[P-w,P+1,P+w,P-1][j]
 if(!val('mode'))Q[P][j]+=.4*(reward(b)+(terminal(b)?0:.9*Math.max(...values(b)))-Q[P][j])
 P=b;steps++;turn++
 if(terminal(P)||steps>=100){ep++;state=terminal(P)?P===4?'Đến đích':'Rơi vào bẫy':'Hết lượt'}
}
function game(){
 let mode=val('method');nodes=0
 function visit(p,e,s,d,max,a,b){
 nodes++;if(p===e)return -10000-d;if(!s.length)return 10000+d
 if(!d)return -100*s.length-Math.min(...s.map(x=>dist(p,x)))-6/dist(p,e)
 let z=max?-Infinity:mode===2?0:Infinity,M=moves(max?p:e)
 for(let x of M){let r=max?visit(x,e,s.filter(t=>t!==x),d,false,a,b):visit(p,x,s,d-1,true,a,b)
 z=max?Math.max(z,r):mode===2?z+r/M.length:Math.min(z,r)
 if(mode===1){if(max)a=Math.max(a,z);else b=Math.min(b,z);if(a>=b)break}}
 return z}
 let best=-Infinity,next=P
 for(let x of moves(P)){let r=visit(x,E,stars.filter(t=>t!==x),val('depth')+1,false,best,Infinity);if(r>best){best=r;next=x}}
 P=next;stars=stars.filter(t=>t!==P);turn++
 if(P!==E&&stars.length){let M=moves(E);E=M[Math.floor(Math.random()*M.length)]}
 state=P===E?'Bị bắt':!stars.length?'Đã thu hết sao':turn>=100?'Hết lượt':''
}
function draw(){
 let dx=840/w,dy=B.height/h,X=a=>(a%w+.5)*dx,Y=a=>(Math.floor(a/w)+.5)*dy
 function cell(a,color){c.fillStyle=color;let t=tab===4?0:1;c.fillRect(X(a)-dx/2+t,Y(a)-dy/2+t,dx-2*t,dy-2*t)}
 function dot(a,color,r){c.fillStyle=color;c.beginPath();c.arc(X(a),Y(a),r,0,7);c.fill()}
 function label(a,t,color,size,x=0,y=0){c.font='bold '+size+'px Arial';c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.fillText(t,X(a)+x,Y(a)+y)}
 c.fillStyle='#102039';c.fillRect(0,0,840,B.height)
 G.forEach((v,a)=>{if(v)cell(a,tab===4?['','#eef6f6','#c1dad2','#f8cf97','#efa369','','','','#c66c45'][v]:tab===0?'#e7eef5':'#233952')})
 if(tab===1){stars.forEach(a=>label(a,'★','#ffcc62',43));dot(P,'#40dfc5',23);label(E,'◆','#ff706f',58);put('stats',(state||'Lượt '+turn)+'\nCòn '+stars.length+' sao · '+nodes+' nút xét lượt này')}
 else if(tab===2){
 G.forEach((v,a)=>{if(!v)return;if(terminal(a)){cell(a,a===4?'#098573':'#bf4758');label(a,a===4?'+1':'−1','white',34);return}
 let ar=values(a),j=ar.indexOf(Math.max(...ar));ar.forEach((x,i)=>{if(isFinite(x))label(a,x.toFixed(2),'#c8d9e5',17,[0,56,0,-56][i],[-46,0,46,0][i])});if(P===a)dot(a,'#0b887b',25);label(a,'↑→↓←'[j],'white',29)})
 put('stats','Lượt hoàn tất '+ep+' · '+turn+' bước\n'+(state||'Đang ở ô '+(P+1)))}
 else{
 for(let j=0;j<frame;j++)cell(S.order[j],'#65b3dd')
 if(frame===S.order.length){c.strokeStyle='#ffbd21';c.lineWidth=Math.max(4,dx*.32);c.lineJoin='round';c.beginPath();S.path.forEach(a=>c.lineTo(X(a),Y(a)));c.stroke()}
 else cell(S.order[frame],'#50dbbf')
 dot(start,'#009776',Math.max(5,dx*.34));dot(end,'#f26b32',Math.max(5,dx*.34))
 put('stats',alg[idx]+' · '+frame+' / '+S.order.length+' nút\n'+(frame===S.order.length?'Đến đích · Chi phí '+S.cost:'Đang duyệt mê cung'))}
}
function advance(batch=1){
 if(tab===1){if(!state)game()}
 else if(tab===2){for(let i=0;i<batch;i++){if(state){P=15;state='';steps=0}learn();if(state&&val('mode'))break}}
 else frame=Math.min(S.order.length,frame+batch)
 draw();return tab===1?!!state:tab===2?val('mode')&&state||ep>=500:frame===S.order.length
}
$('#play').onclick=()=>{if(clock)return stop();if(tab===1&&state||tab===2&&ep>=500)init();if((tab===0||tab===4)&&frame===S.order.length)frame=0
 put('play','Ⅱ Tạm dừng')
 function tick(){let s=val('speed');if(advance(tab===4?s*s:tab===0?Math.ceil(s/4):tab===2&&!val('mode')?Math.ceil(s*s/6):1))return stop();clock=setTimeout(tick,(tab===1||tab===2&&val('mode')?1050:260)/s)}
 tick()}
$('#speed').oninput=()=>put('rate',val('speed')+'/10')
$('#step').onclick=()=>{stop();advance()}
$('#reset').onclick=()=>tab===0||tab===4?selectRun():init()
function point(e){return [e.offsetX*B.width/B.clientWidth,e.offsetY*B.height/B.clientHeight]}
B.onpointerdown=e=>{let [x,y]=point(e);if(tab===0){let a=Math.floor(y*h/B.height)*w+Math.floor(x*w/840);if(G[a]&&a!==start&&reachable.has(a)||a===end){stop();end=a;compare()}return}
 if(tab!==3)return;B.setPointerCapture(e.pointerId);pen=true;c.lineWidth=55;c.lineCap='round';c.strokeStyle='white';c.beginPath();c.moveTo(x,y);c.lineTo(x+.1,y);c.stroke()}
B.onpointermove=e=>{if(pen){c.lineTo(...point(e));c.stroke()}}
B.onpointerup=B.onpointercancel=()=>{if(!pen)return;pen=false
 let data=c.getImageData(0,0,840,840).data,x=840,y=840,r=0,b=0
 for(let i=0;i<840*840;i++)if(data[i*4+3]){x=Math.min(x,i%840);y=Math.min(y,i/840|0);r=Math.max(r,i%840);b=Math.max(b,i/840|0)}
 let t=document.createElement('canvas');t.width=t.height=28;let ctx=t.getContext('2d'),k=20/Math.max(r-x,b-y,1);ctx.imageSmoothingQuality='high';ctx.drawImage(B,x,y,r-x+1,b-y+1,14-(r-x)*k/2,14-(b-y)*k/2,(r-x+1)*k,(b-y+1)*k)
 let input=ctx.getImageData(0,0,28,28).data,z=Array.from({length:784},(_,i)=>input[i*4+3]/255)
 for(let l=0;l<6;l+=2)z=weights[l+1].map((bias,i)=>{for(let j=0;j<z.length;j++)bias+=z[j]*weights[l][i*z.length+j];return l===4?bias:Math.max(0,bias)})
 let m=Math.max(...z);put('stats','Chữ số '+z.indexOf(m)+' · '+(100/z.reduce((s,v)=>s+Math.exp(v-m),0)).toFixed(1)+'% xác suất mô hình')}
openTab(0)
