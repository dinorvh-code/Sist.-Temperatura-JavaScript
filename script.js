var temperatura = Number (prompt("Diga qual é a temperatura"));

if (temperatura < 0){alert("Frio Extremo")}

if (temperatura >= 0 && temperatura < 15){alert("Frio")}

if (temperatura >= 15 && temperatura < 26){alert("Agradável")}

if (temperatura >= 26 && temperatura < 36){alert("Quente")}

if (temperatura >= 36){alert("Muito Quente")}

else{alert("Temperatura Inválida")}