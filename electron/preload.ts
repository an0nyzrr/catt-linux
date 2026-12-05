import {contextBridge,ipcRenderer} from "electron";
contextBridge.exposeInMainWorld("catt",{
 platform:process.platform,
 version:"0.1.0",
 window:{minimize:()=>ipcRenderer.invoke("catt:window:minimize"),toggleMaximize:()=>ipcRenderer.invoke("catt:window:toggle-maximize"),close:()=>ipcRenderer.invoke("catt:window:close")},
 tiktok:{
  setBounds:(bounds:{x:number;y:number;width:number;height:number})=>ipcRenderer.send("catt:tiktok:bounds",bounds),
  setVisible:(visible:boolean)=>ipcRenderer.send("catt:tiktok:visible",visible),
  reload:()=>ipcRenderer.invoke("catt:tiktok:reload"),
  back:()=>ipcRenderer.invoke("catt:tiktok:back"),
  forward:()=>ipcRenderer.invoke("catt:tiktok:forward"),
  openExternal:()=>ipcRenderer.invoke("catt:tiktok:open-external")
 }
});
