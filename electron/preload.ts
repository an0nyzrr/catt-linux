import {contextBridge,ipcRenderer} from "electron";
contextBridge.exposeInMainWorld("catt",{platform:process.platform,version:"0.1.0",window:{minimize:()=>ipcRenderer.invoke("catt:window:minimize"),toggleMaximize:()=>ipcRenderer.invoke("catt:window:toggle-maximize"),close:()=>ipcRenderer.invoke("catt:window:close")}});
