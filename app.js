
(()=>{try{
 const key='sb-okbkhlyhmasidlzcbnaf-auth-token';
 const raw=localStorage.getItem(key);
 const cached=raw?JSON.parse(raw):null;
 const hasRefreshableSession=!!(cached&&cached.refresh_token&&cached.access_token);
 const gate=document.getElementById('authGate');
 if(gate&&!hasRefreshableSession)gate.hidden=false;
}catch(e){const gate=document.getElementById('authGate');if(gate)gate.hidden=false}})();
