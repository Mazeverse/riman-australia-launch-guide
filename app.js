const button=document.getElementById('copy');
const status=document.getElementById('copy-status');
button.addEventListener('click',async()=>{
 const id=document.getElementById('ref-id').textContent;
 try{await navigator.clipboard.writeText(id);button.textContent='Copied';status.textContent='Referral ID copied.';setTimeout(()=>{button.textContent='Copy';status.textContent='';},2500);}
 catch{status.textContent='Please select and copy the referral ID manually.';}
});
