const layouts=["%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%                                 P%% %%%%%%%%%%%%%%%%%%%%%%% %%%%%%%% %% %%   %   %      %%%%%%%   %%     %% %% % % % % %%%% %%%%%%%%% %% %%%%%% %% % % % %             %% %%     %% %% % % % % % %%%%  %%%    %%%%%% %% %  % % %   %    %% %%%%%%%%      %% %% % % %%%%%%%% %%        %% %%%%%% %% %   %%       %%%%%%%%% %%     %%    %%%%%% %%%%%%%      %% %%%%%% %%%%%%%      %       %%%% %% %      %%      %%%%%% %%%%% %    %% %% %%%%%% %%%%%%      %       %%%%% %%     %%        %%%%%% %%%%%%%%%%% %%  %% %%%%%%%%%%%                  %%%%%% %%.         %%%%%%%%%%%%%%%%        %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%","%%%%%%%%%%%%%%%%%%%%%......%G  G%......%%.%%...%%  %%...%%.%%.%o.%........%.o%.%%.%%.%.%%%%%%.%.%%.%%........P.........%%%%%%%%%%%%%%%%%%%%%"]
let pellets,heading
function maze(){
 w=tab?20:36;h=tab?7:18;B.height=h*840/w+46
 let m=layouts[tab];G=Array.from(m,x=>+(x!=='%'));P=m.indexOf('P');E=m.indexOf('G');heading=Math.PI
 stars=Array.from(m,(v,i)=>'.o'.includes(v)?i:-1).filter(i=>i>=0);pellets=stars.length
}
function arcade(){
 let d=840/w,X=i=>d*(i%w+.5),Y=i=>d*(Math.floor(i/w)+.5)
 c.fillStyle='black';c.fillRect(0,0,840,B.height)
 function disk(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 function pac(i){c.save();c.translate(X(i),Y(i));c.rotate(heading);c.fillStyle='#ffff3d';c.beginPath();c.moveTo(0,0);let gap=turn%2?.22:.54;c.arc(0,0,.46*d,gap,Math.PI*2-gap);c.fill();c.restore()}
 if(!tab){
 for(let j=0;j<frame;j++){let i=S.order[j];c.fillStyle='rgb('+(240-170*j/S.order.length)+',0,0)';c.fillRect(X(i)-d/2,Y(i)-d/2,d+.5,d+.5)}
 if(frame===S.order.length){for(let i of S.path)disk(X(i),Y(i),2.8,'#ffdc6f')}
 disk(X(end),Y(end),4,'white');pac(start)
 put('stats',alg[idx]+' · '+frame+' / '+S.order.length+' nút\n'+(frame===S.order.length?'Chi phí '+S.cost:'mediumMaze'))
 }else{
 stars.forEach(i=>disk(X(i),Y(i),layouts[1][i]==='o'?7:3,'white'));pac(P)
 c.save();c.translate(X(E),Y(E));c.fillStyle='#ff3342';c.beginPath();c.arc(0,-2,17,Math.PI,2*Math.PI);for(let i=0;i<=6;i++)c.lineTo(17-i*34/6,i%2?11:17);c.fill()
 for(let x of [-7,7]){disk(x,-4,5,'white');disk(x+2*Math.sign(X(P)-X(E)),-4,2.7,'#1850f3')}c.restore()
 put('stats',(state||'Lượt '+turn)+'\nCòn '+stars.length+' chấm · '+nodes+' nút xét lượt này')}
 c.lineWidth=tab?3:2;c.strokeStyle='#124aff'
 G.forEach((v,i)=>{if(v)return;let x=X(i),y=Y(i);c.beginPath();c.roundRect(x-d*.31,y-d*.31,d*.62,d*.62,d*.22);c.stroke()})
 for(let col of ['#124aff','black']){c.beginPath();G.forEach((v,i)=>{if(!v)for(let j of [i+1,i+w])if(G[j]===0&&(j!==i+1||j%w)){c.moveTo(X(i),Y(i));c.lineTo(X(j),Y(j))}});c.lineWidth=d*.62-(col==='black'?(tab?6:4):0);c.lineCap='round';c.strokeStyle=col;c.stroke()}
 G.forEach((v,i)=>{if(!v&&i%w<w-1&&[i+1,i+w,i+w+1].every(j=>G[j]===0)){c.fillStyle="black";c.fillRect(X(i)-1,Y(i)-1,d+2,d+2)}})
 c.fillStyle='#eee';c.font='24px monospace';c.textAlign='left';c.fillText(tab?'Score: '+((pellets-stars.length)*10-turn+(P===E?-500:!stars.length?500:0)):'mediumMaze   /   '+alg[idx],16,B.height-12)
}
function gridQ(a,ar){
 let x=a%5*168,y=Math.floor(a/5)*135
 c.save();c.translate(x,y);c.strokeStyle='#ddd';c.lineWidth=1.6
 for(let i=0;i<4;i++){let v=ar[i],k=Math.round(210*Math.min(1,Math.abs(v)));c.fillStyle=!isFinite(v)?'#202020':v<0?'rgb('+k+',0,0)':'rgb(0,'+k+',0)'
 c.beginPath();c.moveTo(84,67.5);for(let j of [i,(i+1)%4])c.lineTo([0,168,168,0][j],[0,0,135,135][j]);c.closePath();c.fill();c.stroke()}
 c.restore()
}
function gallery(){
 let box=$('#gallery');box.innerHTML=''
 if(tab<3)return
 let list=tab===3?['Figure1','Figure2','Figure3','CNN-refresh']:['ban-do','mo-rong']
 let labels=tab===3?['Q1 · Perceptron','Q2 · Hồi quy hàm sin','Q3 · MLP','Q5 · CNN']:['Bản đồ 91 × 91 · seed 188','Trung vị số lần mở rộng trên 5 bản đồ mỗi cỡ']
 box.innerHTML='<section><h3>'+(tab===3?'Hình từ lần chạy Python':'Hình từ dữ liệu báo cáo')+'</h3><p>'+(tab===3?'Đây là ảnh chụp khi chạy bộ chấm. CNN được cập nhật ở lần chạy riêng. Các chỉ số trên ảnh độc lập với ô vẽ phía trên.':'Đồ thị tổng hợp 15 bản đồ. Bảng tương tác phía trên hiển thị riêng bản đồ đã chọn.')+'</p><div class="figures">'+list.map((s,i)=>'<div><b>'+labels[i]+'</b><button onclick="zoom(this)" aria-label="Phóng to '+labels[i]+'"><img src="'+s+'.png" alt="'+labels[i]+'"></button></div>').join('')+'</div></section>'
}
function zoom(el){let d=$('dialog');d.querySelector('img').src=el.firstChild.src;d.showModal()}
