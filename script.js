
// ======================================
// CONFIGURACIÓN DE LAS SEIS SORPRESAS
// ======================================

const pistas = [
    {
        dia: 20,
        titulo: "Pista #1 ❤️",
        mensaje: "A veces, las mejores historias comienzan sin que uno las esté buscando. Me gusta estar descubriendo esta contigo."
    },
    {
        dia: 21,
        titulo: "Pista #2 💗",
        mensaje: "Me gusta conocerte, compartir contigo y descubrir poco a poco todas esas pequeñas cosas que te hacen feliz."
    },
    {
        dia: 22,
        titulo: "Pista #3 ✨",
        mensaje: "No sé exactamente qué nos prepara el futuro, pero quiero seguir descrubiendo el mundo contigo."
    },
    {
        dia: 23,
        titulo: "Pista #4 ❤️",
        mensaje: "Hay personas con las que uno quiere seguir creando recuerdos. Y tú eres una de ellas."
    },
    {
        dia: 24,
        titulo: "Pista #5 🎁",
        mensaje: "Mañana quiero preguntarte algo. Espero que te guste esta pequeña sorpresa."
    },
    {
        dia: 25,
        titulo: "Una pregunta especial ❤️",
        mensaje: "Me gusta conocerte, disfruto compartir contigo y quisiera descubrir qué puede llegar a pasar entre nosotros. ¿Quieres ser mi novia?"
    }
];


// ======================================
// ELEMENTOS DE LA PÁGINA
// ======================================

const calendario = document.getElementById("calendario");
const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje-pista");
const titulo = document.getElementById("titulo-pista");

let pistaSeleccionada = null;


// ======================================
// FECHA ACTUAL DE COLOMBIA
// ======================================

function obtenerFechaColombia() {
    const partes = new Intl.DateTimeFormat("en", {
        timeZone: "America/Bogota",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const obtener = tipo =>
        partes.find(parte => parte.type === tipo).value;

    return `${obtener("year")}-${obtener("month")}-${obtener("day")}`;
}

const fechaActual = obtenerFechaColombia();


// ======================================
// CREAR LOS SEIS DÍAS
// ======================================

pistas.forEach((pista, indice) => {

    const fechaPista = `2026-12-${String(pista.dia).padStart(2, "0")}`;

    const disponible = fechaActual >= fechaPista;

    const dia = document.createElement("button");

    dia.textContent = disponible
        ? `${pista.dia} de diciembre ❤️`
        : `${pista.dia} de diciembre 🔒`;

    dia.classList.add("dia-pista");

    if (disponible) {
        dia.classList.add("dia-disponible");
    } else {
        dia.classList.add("dia-bloqueado");
        dia.disabled = true;
    }

    dia.addEventListener("click", function () {

        pistaSeleccionada = indice;

        titulo.textContent = `Día ${pista.dia} de diciembre`;
        mensaje.textContent = "Pulsa el botón para descubrir esta sorpresa.";

        boton.disabled = false;
        boton.textContent = "Descubrir pista ❤️";

    });

    calendario.appendChild(dia);

});


// ======================================
// DESCUBRIR LA PISTA SELECCIONADA
// ======================================

boton.addEventListener("click", function () {

    if (pistaSeleccionada === null) {
        return;
    }

    const pista = pistas[pistaSeleccionada];

    // Si es el 25 de diciembre, mostrar la sorpresa final
    if (pista.dia === 25) {

        titulo.hidden = true;
        mensaje.hidden = true;
        calendario.hidden = true;
        boton.hidden = true;

        document.getElementById("sorpresa-final").hidden = false;

        return;
    }

    // Mostrar normalmente las cinco pistas anteriores
titulo.textContent = pista.titulo;
mensaje.textContent = pista.mensaje;

boton.textContent = "Pista descubierta ❤️";
boton.disabled = true;

});


// ======================================
// INTERACCIÓN DEL OSITO Y LA CARTA
// ======================================

const corazonOsito = document.getElementById("corazon-osito");
const carta = document.getElementById("carta");

corazonOsito.addEventListener("click", function () {

    carta.hidden = false;

    corazonOsito.textContent = "💗";

});


// ======================================
// RESPUESTA: ¡SÍ, QUIERO!
// ======================================

const respuestaSi = document.getElementById("respuesta-si");
const respuestaPensarlo = document.getElementById("respuesta-pensarlo");
const respuestaFinal = document.getElementById("respuesta-final");

respuestaSi.addEventListener("click", function () {

    respuestaFinal.hidden = false;

    respuestaFinal.innerHTML = `
        <h2>¡Me hace mucha ilusión! ❤️</h2>
        <p>
            Gracias por darme la oportunidad de seguir
            construyendo algo bonito contigo,TE AMO MUCHO MAMI❤️!.
        </p>
        <div class="corazones-celebracion">
    💗 ❤️ 💕 ❤️ 💗
</div>
    `;

    carta.hidden = true;

});

// ======================================
// RESPUESTA: QUIERO PENSARLO
// ======================================

respuestaPensarlo.addEventListener("click", function () {

    respuestaFinal.hidden = false;

    respuestaFinal.innerHTML = `
    <h2>Claro que sí 💗</h2>
    <p>
        Quiero que sepas que respeto lo que sientes.
        Tómate el tiempo que necesites.
        Me gusta compartir contigo y quiero que
        todo lo que construyamos sea sincero.
    </p>
    <p>Gracias por escucharme. ❤️</p>
`;

    carta.hidden = true;

});

// ======================================
// MÚSICA DE FONDO
// ======================================

const musica = document.getElementById("musica-fondo");

document.addEventListener("click", function iniciarMusica() {

    musica.play().catch(error => {
        console.log("No se pudo iniciar la música:", error);
    });

    document.removeEventListener("click", iniciarMusica);

});

// CONTROL DE MÚSICA

const controlMusica = document.getElementById("control-musica");

controlMusica.addEventListener("click", function (event) {
    event.stopPropagation();

    if (musica.paused) {
        musica.play();
        controlMusica.textContent = "⏸️ Pausar música";
    } else {
        musica.pause();
        controlMusica.textContent = "▶️ Reanudar música";
    }
});
