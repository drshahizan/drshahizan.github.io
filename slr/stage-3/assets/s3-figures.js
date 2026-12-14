(()=>{'use strict';
const dl=(name,blob)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},400)};
document.addEventListener('click',e=>{const b=e.target.closest('.s3fig-tools button');if(!b)return;
  const fig=b.closest('.s3fig');const svg=fig.querySelector('.s3fig-h svg');if(!svg)return;
  const src=new XMLSerializer().serializeToString(svg);const name=fig.dataset.file||('stage3-'+fig.id.replace(/^fig-/,''));
  if(b.dataset.fmt==='svg'){dl(name+'.svg',new Blob([src],{type:'image/svg+xml'}));return}
  const vb=svg.viewBox.baseVal,s=2,img=new Image();
  img.onload=()=>{const c=document.createElement('canvas');c.width=vb.width*s;c.height=vb.height*s;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);c.toBlob(bl=>dl(name+'.png',bl),'image/png')};
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src)});
})();
