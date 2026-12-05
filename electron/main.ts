import {app,BrowserWindow} from "electron";
import path from "node:path";
function createWindow(){
  const win=new BrowserWindow({width:1440,height:900,minWidth:1000,minHeight:680,backgroundColor:"#171311",title:"CATT",webPreferences:{preload:path.join(__dirname,"preload.js"),contextIsolation:true,sandbox:true,nodeIntegration:false}});
  if(process.env.VITE_DEV_SERVER_URL) void win.loadURL(process.env.VITE_DEV_SERVER_URL);
  else void win.loadFile(path.join(__dirname,"../dist/index.html"));
}
app.whenReady().then(()=>{createWindow();app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit();});