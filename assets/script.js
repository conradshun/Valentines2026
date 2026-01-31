document.addEventListener('DOMContentLoaded',()=>{
  const wraps = document.querySelectorAll('.image-wrap');
  wraps.forEach(wrap=>{
    const input = wrap.querySelector('.img-input');
    const img = wrap.querySelector('.inv-img');

    // Click label triggers input; handle file selection
    input.addEventListener('change', e=>{
      const file = e.target.files && e.target.files[0];
      if(!file) return;
      const url = URL.createObjectURL(file);
      img.src = url;
      img.onload = ()=>URL.revokeObjectURL(url);
    });

    // Drag & drop support
    ['dragenter','dragover'].forEach(ev=>{
      wrap.addEventListener(ev, e=>{e.preventDefault();wrap.classList.add('dragging')});
    });
    ['dragleave','drop'].forEach(ev=>{
      wrap.addEventListener(ev, e=>{e.preventDefault();wrap.classList.remove('dragging')});
    });
    wrap.addEventListener('drop', e=>{
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if(!f) return;
      input.files = e.dataTransfer.files;
      const url = URL.createObjectURL(f);
      img.src = url;
      img.onload = ()=>URL.revokeObjectURL(url);
    });
  });
});
