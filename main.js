const{app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{const w=new BrowserWindow({fullscreen:true,autoHideMenuBar:true,backgroundColor:'#000'});w.loadFile('app/src/main/assets/index.html')});
app.on('window-all-closed',()=>app.quit());
