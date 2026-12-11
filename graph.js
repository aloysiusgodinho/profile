const ctx=document.querySelector('canvas').getContext('2d');
const {sin,cos,PI}=Math,N=108,M=10;
function point(t){
 const x=sin(t)+2*sin(2*t), y=cos(t)-2*cos(2*t), z=-sin(3*t);
 return [x*.94+y*.342, (x*.342-y*.94)*.94+z*.342,z*.94-(x*.342-y*.94)*.342]
}
let nodes=[],shapes=[];
for(let i=0;i<N;i++){
 let t=i*2*PI/N,c=point(t),b=point(t+.001),[x,y,z]=b.map((v,k)=>v-c[k]),h=Math.hypot(x,y),l=Math.hypot(x,y,z);
 for(let j=0;j<M;j++){
 let a=j*2*PI/M+t*3,u=.57*cos(a),v=.57*sin(a);
 nodes.push([c[0]-u*y/h-v*z*x/h/l,c[1]+u*x/h-v*z*y/h/l,c[2]+v*h/l])
 }}
let bounds=[0,1].map(k=>{let d=nodes.map(p=>p[k]);return [Math.min(...d),Math.max(...d)]});
let scale=Math.min(1440/(bounds[0][1]-bounds[0][0]),1230/(bounds[1][1]-bounds[1][0]));
nodes.forEach(p=>{for(let k=0;k<2;k++)p[k]=(p[k]-(bounds[k][0]+bounds[k][1])/2)*scale+[750,650][k]});
nodes.forEach((p,i)=>{
const next=(di,dj)=>nodes[((Math.floor(i/M)+di)%N)*M+(i%M+dj)%M];
for(let [di,dj] of [[1,0],[0,1],[1,1],[2,9],[3,2]]){
let q=next(di,dj);shapes.push([(p[2]+q[2])/2,p,q,di])}
shapes.push([p[2]+.05,p,null,i])});
shapes.sort((a,b)=>a[0]-b[0]).forEach(([z,p,q,i])=>{
let f=(z+1.6)/3.2;
ctx.beginPath();
if(q){ctx.moveTo(...p);ctx.lineTo(...q);ctx.lineWidth=1.35+f;ctx.strokeStyle='rgba(19,79,191,'+((.29+f*.57)*(i>1?.54:1))+')';ctx.stroke()}
else{ctx.arc(p[0],p[1],(i%7===0?9:4.7)*(.62+f*.66),0,2*PI);ctx.fillStyle='rgb('+(82-75*f)+','+(138-83*f)+','+(226-62*f)+')';ctx.fill()}
})
