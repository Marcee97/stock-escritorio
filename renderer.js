document.getElementById("btn").addEventListener("click", async () => {
    const registros = await window.api.getRegistros();
    console.log(registros);

    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    registros.forEach(reg => {
        const li = document.createElement("li");
        li.textContent = reg.usuario; // ajustá al nombre de columna que tengas
        lista.appendChild(li);
    });
});
