const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow(){
  const w = new BrowserWindow({
    width: 420,
    height: 560,
    webPreferences: { preload: path.join(__dirname,'preload.js'), contextIsolation: true }
  });
  w.loadFile('Index.html');
  // w.removeMenu();
}

app.whenReady().then(createWindow);
app.on('window-all-closed', ()=> { if(process.platform !== 'darwin') app.quit(); });