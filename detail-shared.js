/* 콘텐츠 상세 패널 상단(버튼 줄 + 영상) 공통 모듈
   - 연수원 「콘텐츠 상세 패널」과 갤럭시 「콘텐츠 노드 패널」이 같이 쓴다. 모양을 바꿀 땐 여기만 고친다.
   - 영상은 URL 참조만 한다(내려받아 저장하지 않음). 영상 경로는 DETAIL_VIDEO_SRC 한 곳. */
(function () {
  var SRC = 'https://vod.cdn.hunet.co.kr/eLearning/Hunet/HLAC20366/High/01_02.mp4';
  var css = '' +
    '.dtx{--dx-sp-3:6px;--dx-sp-4:8px;--dx-sp-6:12px;--dx-sp-10:20px;--dx-btn36:36px;--dx-btn32:32px;--dx-r:8px;--dx-black:var(--static-black,#000000);--dx-bg:var(--bg-header,#1b1c1e);--dx-bg-h:var(--line-header,#333438);--dx-w:var(--static-white,#ffffff);--dx-dim:var(--bg-dim,#00000040);}' +
    '.dtx-bar{display:flex;align-items:center;justify-content:space-between;height:64px;padding:var(--dx-sp-6,12px) 0;flex:0 0 auto}' +
    '.dtx-gx{display:inline-flex;align-items:center;gap:var(--dx-sp-3,6px);height:var(--dx-btn36,36px);padding:0 var(--dx-sp-6,12px) 0 var(--dx-sp-4,8px);border:0;border-radius:var(--dx-r,8px);background:var(--dx-bg,#1b1c1e);color:var(--dx-w,#ffffff);font:700 14px/1.6 var(--font-default,Pretendard,sans-serif);white-space:nowrap;cursor:pointer}' +
    '.dtx-gx:hover{background:var(--dx-bg-h,#333438)}.dtx-gx svg{width:16px;height:16px;flex:0 0 auto;color:var(--dx-w,#ffffff)}' +
    '.dtx-r{display:flex;gap:4px;align-items:center}' +
    '.dtx-vw{padding:0 0 var(--dx-sp-6,12px)}.dtx-pad{padding:0 var(--dx-sp-10,20px)}' +
    '.dtx-vid{position:relative;aspect-ratio:16/9;border-radius:var(--dx-r,8px);overflow:hidden;background:var(--dx-black,#000000);color:var(--dx-w,#ffffff)}' +
    '.dtx-vid video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;cursor:pointer}' +
    '.dtx-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:48px;height:48px;border:0;border-radius:900px;background:var(--dx-dim,#00000040);color:var(--dx-w,#ffffff);display:none;place-items:center;cursor:pointer}.dtx-vid.paused .dtx-play{display:grid}.dtx-play svg{width:24px;height:24px}' +
    '.dtx-ctl{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:var(--dx-sp-4,8px);padding:var(--dx-sp-4,8px) var(--dx-sp-6,12px);font:600 12px/1.6 var(--font-default,Pretendard,sans-serif);color:var(--dx-w,#ffffff)}' +
    '.dtx-ctl .sp{flex:1 1 auto}.dtx-ctl button{display:inline-grid;place-items:center;width:var(--dx-btn32,32px);height:var(--dx-btn32,32px);border:0;background:none;color:inherit;cursor:pointer}.dtx-ctl button svg{width:18px;height:18px}' +
    '.dtx-nosrc .dtx-ctl,.dtx-nosrc .dtx-play{display:none}';
  var I = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>',
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'
  };
  function fmt(t) { t = Math.floor(t || 0); return Math.floor(t / 60) + ':' + ('0' + (t % 60)).slice(-2); }
  function ensureCss() {
    if (document.getElementById('dtx-css')) return;
    var st = document.createElement('style'); st.id = 'dtx-css'; st.textContent = css; document.head.appendChild(st);
  }
  ensureCss();
  /* 버튼 줄: label·iconSvg = 왼쪽 버튼, attrs = 버튼 속성 문자열(id, data-act 등), right = 오른쪽 버튼 마크업 */
  function bar(o) {
    return '<div class="dtx dtx-bar"><button type="button" class="dtx-gx" ' + (o.attrs || '') + '>' + o.iconSvg + o.label + '</button><div class="dtx-r">' + (o.right || '') + '</div></div>';
  }
  function video(poster, label) {
    return '<div class="dtx dtx-vw"><div class="dtx dtx-vid paused' + (SRC ? '' : ' dtx-nosrc') + '"><video autoplay muted loop playsinline preload="auto" poster="' + (poster || '') + '" aria-label="' + (label || '') + ' 미리보기 영상"' + (SRC ? ' src="' + SRC + '"' : '') + '></video>' +
      '<button type="button" class="dtx-play" data-dtx="toggle" aria-label="재생">' + I.play + '</button>' +
      '<div class="dtx-ctl"><span class="dtx-t">0:00 / 0:00</span><span class="sp"></span><button type="button" data-dtx="mute" aria-label="음소거 해제">' + I.mute + '</button><button type="button" data-dtx="full" aria-label="전체 화면">' + I.full + '</button></div></div></div>';
  }
  function sync(v) {
    var box = v.closest('.dtx-vid'); if (!box) return;
    box.classList.toggle('paused', v.paused);
    var t = box.querySelector('.dtx-t'); if (t) t.textContent = fmt(v.currentTime) + ' / ' + fmt(v.duration);
    var m = box.querySelector('[data-dtx=mute]'); if (m) { m.innerHTML = v.muted ? I.mute : I.vol; m.setAttribute('aria-label', v.muted ? '음소거 해제' : '음소거'); }
  }
  ['timeupdate', 'loadedmetadata', 'play', 'pause', 'volumechange'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (e.target && e.target.tagName === 'VIDEO') sync(e.target); }, true);
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.dtx-vid'); if (!b) return;
    var v = b.querySelector('video'), a = e.target.closest('[data-dtx]'), k = a ? a.getAttribute('data-dtx') : (e.target === v ? 'toggle' : '');
    if (!k) return;
    if (k === 'toggle') { if (v.paused) v.play(); else v.pause(); }
    else if (k === 'mute') { v.muted = !v.muted; }
    else if (k === 'full') { if (v.requestFullscreen) v.requestFullscreen(); }
  });
  window.DETAIL_VIDEO_SRC = SRC;
  function pad(h) { return '<div class="dtx dtx-pad">' + h + '</div>'; }
  window.DT = { bar: bar, video: video, pad: pad };
})();
