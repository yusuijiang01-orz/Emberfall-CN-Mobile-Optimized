(()=>{
const root=document.documentElement;
const query=new URLSearchParams(location.search);
const touch=matchMedia('(pointer:coarse)');
const force=query.get('mobile');
function apply(){root.classList.toggle('mobile-rpg',force==='1'||(force!=='0'&&touch.matches));}
apply();touch.addEventListener?.('change',apply);
const overlay=document.createElement('div');overlay.id='rotateNotice';overlay.innerHTML=`<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><rect x="15" y="25" width="35" height="62" rx="5"/><rect x="44" y="13" width="43" height="27" rx="4"/><path d="M57 81a34 34 0 0 0 31-34m-9 8 9-8 5 12"/><circle cx="32.5" cy="80" r="1.5"/></svg><strong>请将手机旋转至横屏</strong><div>横屏模式下使用左侧摇杆与右侧战斗按键。</div><small>若无法旋转，请关闭系统的竖屏方向锁定。</small><button type="button">尝试进入全屏</button>`;
overlay.querySelector('button').onclick=async()=>{try{await document.documentElement.requestFullscreen?.();await screen.orientation?.lock?.('landscape')}catch{}};
document.body.append(overlay);
})();
