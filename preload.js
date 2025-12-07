const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("api", {
    getRegistros: async () => {
        const res = await fetch("http://localhost:3000/");
        return await res.json();
    }
});
