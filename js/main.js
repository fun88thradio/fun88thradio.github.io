document.getElementById('year').textContent=new Date().getFullYear()
const bar=document.querySelector('.progress')
function update(){
 const length=document.documentElement.scrollHeight-innerHeight
 bar.style.transform='scaleX('+(length>0?Math.min(scrollY/length,1):1)+')'
}
addEventListener('scroll',update,{passive:true})
addEventListener('resize',update)
addEventListener('load',update)
document.addEventListener('toggle',update,true)
