document.getElementById("btnGenerar").addEventListener("click", () => {
  const peso = parseFloat(document.getElementById("peso").value);
  const estatura = parseFloat(document.getElementById("estatura").value);
  const edad = parseInt(document.getElementById("edad").value);
  const condicion = document.getElementById("condicion").value;
  const rutina = document.getElementById("rutina").value;
  const dias = document.getElementById("dias").value;
  const intensidad = document.getElementById("intensidad").value;

  if (!peso || !estatura || !edad) {
    alert("Por favor, completa todos los datos del usuario 🧍‍♂️");
    return;
  }

  const imc = (peso / ((estatura / 100) ** 2)).toFixed(2);
  const nivel = imc < 18.5 ? "Bajo peso" : imc < 25 ? "Normal" : imc < 30 ? "Sobrepeso" : "Obesidad";

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `
    <h3>Tu resultado 🧾</h3>
    <p><strong>IMC:</strong> ${imc} (${nivel})</p>
    <p><strong>Condición médica:</strong> ${condicion}</p>
    <p><strong>Rutina:</strong> ${rutina} (${dias} días / Intensidad ${intensidad})</p>
    <p>💪 <em>Tu plan personalizado está listo, revisa tus menús recomendados abajo.</em></p>
  `;
  resultado.style.display = "block";

  // Mostrar sección de menús
  generarMenus(condicion, nivel);
});

function generarMenus(condicion, nivel) {
  const menus = {
    normal: [
      { tipo: "Desayuno", comida: "Avena con frutas y yogur natural - 2 huevos revueltos y pan integral - homelette de espinacas y queso + infusion sin azucar" },
      { tipo: "Almuerzo", comida: "Pollo a la plancha con arroz integral y verduras - tarta de espinacas o verduras " },
      { tipo: "Cena", comida: "Pescado al horno con ensalada verde - atun con arroz - salteado de pollo, tomate, coclo y huevo" },
      { tipo: "Snack", comida: "Nueces y una manzana - yogurt natural y alemndras - verduras al vapor - atun y dos huevos" }
    ],
    sobrepeso: [
      { tipo: "Desayuno", comida: "Smoothie verde con espinaca, pepino y manzana - huevos revueltos con zanahora ' chia pudding con yogurt griego y frutos rojos" },
      { tipo: "Almuerzo", comida: "Ensalada de atún con huevo y garbanzos - calabacines rellenos con carne magra y queso" },
      { tipo: "Cena", comida: "Pechuga de pollo con calabacín al vapor - sopa de verduras" },
      { tipo: "Snack", comida: "Yogur bajo en grasa - gelatina light - fruta baja en azucar" }
    ],
    bajo: [
      { tipo: "Desayuno", comida: "Tostadas con palta y huevo - licuado de banana y avena" },
      { tipo: "Almuerzo", comida: "Pasta con carne magra y tomate - papas hervidas u horneadas con pollo y huebo" },
      { tipo: "Cena", comida: "Arroz con lentejas y aceite de oliva - sopa de verduras con pan integral" },
      { tipo: "Snack", comida: "pan con pasta de mani y frutas - galletas de avena y miel " }
    ],
    obesidad: [
      { tipo: "Desayuno", comida: "Huevos revueltos con vegetales - smothie verde con espinaca, manzana, pepino y jengibre" },
      { tipo: "Almuerzo", comida: "Pollo grillado con brócoli - pescado o pollo al horno con pure de zapallo" },
      { tipo: "Cena", comida: "Sopa de verduras con legumbres - ensalada mixta con legumbres y aceite de oliva" },
      { tipo: "Snack", comida: "Frutos secos (porción pequeña) - infusion con galletas integrales" }
    ]
  };

  let plan;
  if (nivel === "Bajo peso") plan = menus.bajo;
  else if (nivel === "Sobrepeso") plan = menus.sobrepeso;
  else if (nivel === "Obesidad") plan = menus.obesidad;
  else plan = menus.normal;

  const menuContent = document.getElementById("menu-content");
  menuContent.innerHTML = plan.map(
    item => `<div class="menu-item"><strong>${item.tipo}</strong><br>${item.comida}</div>`
  ).join("");

  document.getElementById("menus").style.display = "block";
}
