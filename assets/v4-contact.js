(() => {
  const form=document.getElementById("v4-contact-form");
  if(!form)return;
  const status=document.getElementById("v4-contact-status");
  const button=form.querySelector('button[type="submit"]');
  const playChime=()=>{
    try{
      const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
      const ctx=new C();[659.25,880].forEach((frequency,index)=>{
        const osc=ctx.createOscillator(),gain=ctx.createGain(),at=ctx.currentTime+index*.12;
        osc.type="sine";osc.frequency.setValueAtTime(frequency,at);
        gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(.08,at+.018);gain.gain.exponentialRampToValueAtTime(.0001,at+.2);
        osc.connect(gain);gain.connect(ctx.destination);osc.start(at);osc.stop(at+.22);
      });setTimeout(()=>ctx.close().catch(()=>{}),700);
    }catch(_){}
  };
  form.addEventListener("submit",async event=>{
    event.preventDefault();\n    if (!form.reportValidity()) return;
    status.className="v4-contact-status";status.textContent="Sending your message…";
    button.disabled=true;button.textContent="Sending…";
    const data=Object.fromEntries(new FormData(form).entries());
    try{
      const response=await fetch("/api/contact",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(data)});
      const result=await response.json().catch(()=>({}));
      if(!response.ok||!result.ok)throw new Error(result.error||"Your message could not be sent. Please try again.");
      form.reset();status.className="v4-contact-status success";status.textContent="Message received. A confirmation email has been sent to your inbox.";
      button.textContent="Message sent";playChime();
    }catch(error){
      status.className="v4-contact-status error";status.textContent=(error&&error.message)||"Message not sent. Please email rjelvan.bdm@operavaglobal.com directly.";
      button.disabled=false;button.textContent="Try again";
    }
  });
})();
