import {app,BrowserWindow,WebContentsView,ipcMain,Menu,shell} from "electron";
import path from "node:path";

const TIKTOK_HOME="https://www.tiktok.com/foryou";
const isTikTokUrl=(value:string)=>{try{const url=new URL(value);return url.protocol==="https:"&&(url.hostname==="tiktok.com"||url.hostname.endsWith(".tiktok.com"));}catch{return false;}};

function createWindow(){
 const win=new BrowserWindow({width:1440,height:900,minWidth:1000,minHeight:680,backgroundColor:"#171311",title:"CATT",frame:false,autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,"preload.js"),contextIsolation:true,sandbox:true,nodeIntegration:false,devTools:false}});
 Menu.setApplicationMenu(null);

 const tiktokView=new WebContentsView({webPreferences:{partition:"persist:catt-tiktok",contextIsolation:true,sandbox:true,nodeIntegration:false,devTools:false}});
 win.contentView.addChildView(tiktokView);
 tiktokView.setBounds({x:0,y:0,width:0,height:0});
 tiktokView.setVisible(false);
 tiktokView.webContents.setWindowOpenHandler(({url})=>{if(url.startsWith("https://"))void shell.openExternal(url);return {action:"deny"};});
 tiktokView.webContents.on("will-navigate",(event,url)=>{if(!isTikTokUrl(url)){event.preventDefault();if(url.startsWith("https://"))void shell.openExternal(url);}});
 tiktokView.webContents.on("will-redirect",(event,url)=>{if(!isTikTokUrl(url)){event.preventDefault();if(url.startsWith("https://"))void shell.openExternal(url);}});
 tiktokView.webContents.session.setPermissionRequestHandler((_contents,_permission,callback)=>callback(false));
 void tiktokView.webContents.loadURL(TIKTOK_HOME);

 ipcMain.removeAllListeners("catt:tiktok:bounds");
 ipcMain.removeAllListeners("catt:tiktok:visible");
 ipcMain.removeHandler("catt:tiktok:reload");
 ipcMain.removeHandler("catt:tiktok:back");
 ipcMain.removeHandler("catt:tiktok:forward");
 ipcMain.removeHandler("catt:tiktok:open-external");
 ipcMain.removeHandler("catt:window:minimize");
 ipcMain.removeHandler("catt:window:toggle-maximize");
 ipcMain.removeHandler("catt:window:close");
 ipcMain.on("catt:tiktok:bounds",(event,bounds:{x:number;y:number;width:number;height:number})=>{
  if(event.sender!==win.webContents||!bounds)return;
  const values=[bounds.x,bounds.y,bounds.width,bounds.height];
  if(!values.every(Number.isFinite))return;
  const width=Math.max(0,Math.min(Math.round(bounds.width),win.getContentBounds().width));
  const height=Math.max(0,Math.min(Math.round(bounds.height),win.getContentBounds().height));
  tiktokView.setBounds({x:Math.max(0,Math.round(bounds.x)),y:Math.max(0,Math.round(bounds.y)),width,height});
 });
 ipcMain.on("catt:tiktok:visible",(event,visible:boolean)=>{if(event.sender===win.webContents)tiktokView.setVisible(visible);});
 ipcMain.handle("catt:tiktok:reload",()=>tiktokView.webContents.reload());
 ipcMain.handle("catt:tiktok:back",()=>{if(tiktokView.webContents.navigationHistory.canGoBack())tiktokView.webContents.navigationHistory.goBack();});
 ipcMain.handle("catt:tiktok:forward",()=>{if(tiktokView.webContents.navigationHistory.canGoForward())tiktokView.webContents.navigationHistory.goForward();});
 ipcMain.handle("catt:tiktok:open-external",()=>shell.openExternal(TIKTOK_HOME));

 ipcMain.handle("catt:window:minimize",()=>win.minimize());
 ipcMain.handle("catt:window:toggle-maximize",()=>{if(win.isMaximized())win.unmaximize();else win.maximize();return win.isMaximized();});
 ipcMain.handle("catt:window:close",()=>win.close());
 win.webContents.on("before-input-event",(event,input)=>{const key=input.key.toLowerCase();if(key==="f12"||((input.control||input.meta)&&input.shift&&["i","j","c"].includes(key)))event.preventDefault();});
 if(process.env.VITE_DEV_SERVER_URL)void win.loadURL(process.env.VITE_DEV_SERVER_URL);else void win.loadFile(path.join(__dirname,"../dist/index.html"));
 win.on("closed",()=>{if(!tiktokView.webContents.isDestroyed())tiktokView.webContents.close();});
}
app.whenReady().then(()=>{createWindow();app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit();});
