import {app,BrowserWindow,ipcMain,Menu} from "electron";
import path from "node:path";
function createWindow(){
 const win=new BrowserWindow({width:1440,height:900,minWidth:1000,minHeight:680,backgroundColor:"#171311",title:"CATT",frame:false,autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,"preload.js"),contextIsolation:true,sandbox:true,nodeIntegration:false,devTools:false}});
 Menu.setApplicationMenu(null);
 ipcMain.handle("catt:window:minimize",()=>win.minimize());
 ipcMain.handle("catt:window:toggle-maximize",()=>{if(win.isMaximized())win.unmaximize();else win.maximize();return win.isMaximized();});
 ipcMain.handle("catt:window:close",()=>win.close());
 win.webContents.on("before-input-event",(event,input)=>{const key=input.key.toLowerCase();if(key==="f12"||((input.control||input.meta)&&input.shift&&["i","j","c"].includes(key)))event.preventDefault();});
 if(process.env.VITE_DEV_SERVER_URL)void win.loadURL(process.env.VITE_DEV_SERVER_URL);else void win.loadFile(path.join(__dirname,"../dist/index.html"));
}
app.whenReady().then(()=>{createWindow();app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit();});
