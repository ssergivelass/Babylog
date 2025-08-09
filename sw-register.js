// Simple SW registration + update flow
(function(){
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('./service-worker.js');
      // Listen for updates
      if (reg.waiting) showUpdateToast(reg);
      reg.addEventListener('updatefound', () => {
        const sw = reg.installing;
        if (!sw) return;
        sw.addEventListener('statechange', () => {
          if (sw.state === 'installed' && navigator.serviceWorker.controller) {
            showUpdateToast(reg);
          }
        });
      });
      // Reload when new SW takes control after user accepts
      navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload());
    } catch(e){ console.warn('SW registration failed', e); }
  });

  function showUpdateToast(reg){
    const toast = document.createElement('div');
    toast.setAttribute('role','status');
    toast.style.position = 'fixed';
    toast.style.inset = 'auto 16px 16px 16px';
    toast.style.padding = '12px 14px';
    toast.style.borderRadius = '12px';
    toast.style.background = '#15171d';
    toast.style.color = '#e5e7eb';
    toast.style.border = '1px solid #23262e';
    toast.style.boxShadow = '0 10px 30px rgba(0,0,0,.35)';
    toast.style.zIndex = '9999';
    toast.textContent = 'Nueva versión lista. Actualiza para obtener mejoras.';
    const btn = document.createElement('button');
    btn.textContent = 'Actualizar';
    btn.className = 'btn';
    btn.style.marginLeft = '12px';
    btn.onclick = () => reg.waiting?.postMessage({type:'SKIP_WAITING'});
    toast.appendChild(btn);
    document.body.appendChild(toast);
  }
})();