const fs = require ("fs");

//leemos el contenido del documento
const contenidoCSV = fs.readFileSync("./datos.csv", "utf-8");

//separamos en filas
const filas = contenidoCSV.split("\n");

//separamos cabecera del resto
const cabeceras = filas[0].split(",");

//creamos los objetos ignorando la primera fila
const datos = filas.slice(1).map(fila => {
    const valores = fila.split(",");
    const objeto = {};

    cabeceras.forEach((cabecera, index) =>{
        objeto[cabecera.trim()] = valores[index].trim();
    });

    return objeto;
});

fs.writeFileSync("datos.json", JSON.stringify(datos, null, 2));