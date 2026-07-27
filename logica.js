// --- VARIABLES GENERALES ---
let dinero = 5000;
let aire = 100, agua = 100, bio = 100, poli = 100, humedal = 100;
let seleccionado = null;

// --- ACERTIJOS: SOLO APARECEN CUANDO NO TIENES DINERO ---
const acertijos = [
    {
        pregunta: "¿Qué función cumplen los humedales cuando llueve mucho?",
        respuesta: "Evitan inundaciones",
        explicacion: "Los humedales guardan el agua como una esponja y la liberan poco a poco.",
        premio: 600
    },
    {
        pregunta: "¿Quiénes ayudan a que crezcan las plantas y los frutos?",
        respuesta: "Los polinizadores",
        explicacion: "Abejas, mariposas y otros animales llevan el polen entre flores para que nazcan frutos y semillas.",
        premio: 500
    },
    {
        pregunta: "¿Por qué los árboles son fundamentales para el aire?",
        respuesta: "Limpian el aire",
        explicacion: "Absorben gases contaminantes y producen el oxígeno que necesitamos para vivir.",
        premio: 700
    },
    {
        pregunta: "¿Qué pasa si cubrimos el humedal con cemento o construcciones?",
        respuesta: "Se pierde el agua",
        explicacion: "El suelo ya no absorbe el agua, se va rápido y el humedal se seca.",
        premio: 550
    },
    {
        pregunta: "¿Qué beneficio nos dan los humedales además de guardar agua?",
        respuesta: "Dan agua limpia",
        explicacion: "Las plantas y el suelo del humedal filtran la suciedad del agua de lluvia.",
        premio: 650
    }
];

// DATOS DE CONSTRUCCIONES
const datos = {
    casa:   {costo:800, aire:-2, agua:-1, bio:+1, poli:+1, humedal:-1},
    fabrica:{costo:3000, aire:-15, agua:-8, bio:-10, poli:-5, humedal:-12},
    parque: {costo:500, aire:+8, agua:+5, bio:+12, poli:+10, humedal:+8},
    calle:  {costo:300, aire:-1, agua:-1, bio:-3, poli:-1, humedal:-2}
};

// --- INICIO DEL JUEGO ---
document.getElementById('btn-jugar').addEventListener('click', () => {
    document.getElementById('pantalla-inicio').classList.add('oculto');
    document.getElementById('pantalla-juego').classList.remove('oculto');
});

// Seleccionar qué construir
document.querySelectorAll('.btn-construir').forEach(btn => {
    btn.addEventListener('click', () => {
        seleccionado = {
            tipo: btn.dataset.tipo,
            costo: parseInt(btn.dataset.costo)
        };
    });
});

// --- ACCIÓN AL HACER CLIC EN EL MAPA ---
document.getElementById('mapa').addEventListener('click', e => {
    if(!seleccionado) return;

    // SI NO TIENES DINERO: sale el acertijo para ganarlo
    if(dinero < seleccionado.costo) {
        alert('💸 No tienes suficiente dinero.\nResponde el acertijo para ganar fondos y seguir construyendo.');
        mostrarAcertijo();
        return;
    }

    // Si sí tienes dinero: construyes normalmente
    dinero -= seleccionado.costo;
    const d = datos[seleccionado.tipo];
    aire = Math.max(0, Math.min(100, aire + d.aire));
    agua = Math.max(0, Math.min(100, agua + d.agua));
    bio  = Math.max(0, Math.min(100, bio  + d.bio));
    poli = Math.max(0, Math.min(100, poli + d.poli));
    humedal = Math.max(0, Math.min(100, humedal + d.humedal));

    // Dibujar la construcción donde hiciste clic
    const img = document.createElement('img');
    img.src = `${seleccionado.tipo}.png`;
    img.className = 'construccion';
    img.style.left = (e.offsetX - 25) + 'px';
    img.style.top  = (e.offsetY - 25) + 'px';
    document.getElementById('mapa').appendChild(img);

    seleccionado = null;
    actualizarPantalla();
    revisarEstado();
});

// --- FUNCIÓN DEL ACERTIJO ---
function mostrarAcertijo(){
    const acertijo = acertijos[Math.floor(Math.random() * acertijos.length)];
    const respuesta = prompt(`🧠 ACERTIJO ECOLÓGICO:\n${acertijo.pregunta}`);

    if(respuesta && respuesta.trim().toLowerCase() === acertijo.respuesta.toLowerCase()){
        dinero += acertijo.premio;
        alert(`✅ ¡RESPUESTA CORRECTA!\nGanaste $${acertijo.premio} para seguir construyendo.\n\n📚 ${acertijo.explicacion}`);
    }else{
        alert(`❌ Respuesta incorrecta.\nLa respuesta correcta es: ${acertijo.respuesta}\n\n📚 ${acertijo.explicacion}`);
    }
    actualizarPantalla();
}

// --- ACTUALIZAR LOS INDICADORES ---
function actualizarPantalla(){
    document.getElementById('dinero').textContent = dinero;
    document.getElementById('aire').textContent = aire;
    document.getElementById('agua').textContent = agua;
    document.getElementById('bio').textContent = bio;
    document.getElementById('poli').textContent = poli;
    document.getElementById('humedal').textContent = humedal;

    // Efectos visuales según contaminación
    let capa = document.querySelector('.capa-contaminacion') || Object.assign(document.createElement('div'), {className:'capa-contaminacion'});
    if(aire < 40) capa.style.background = 'rgba(70,70,70,0.4)';
    else if(humedal < 30) capa.style.background = 'rgba(100,60,20,0.3)';
    else capa.style.background = 'rgba(0,0,0,0)';
    document.getElementById('mapa').appendChild(capa);
}

// --- ADVERTENCIAS Y FIN DEL JUEGO ---
function revisarEstado(){
    if(aire < 30) alert('⚠️ ¡ALERTA! La calidad del aire está bajando mucho.');
    if(agua < 30) alert('⚠️ ¡ALERTA! Se está agotando el agua disponible.');
    if(poli < 30) alert('⚠️ ¡ALERTA! Los polinizadores están desapareciendo.');
    if(humedal < 30) alert('⚠️ ¡ALERTA! El humedal está a punto de destruirse.');

    if(aire <=0 || agua <=0 || poli <=0 || humedal <=0){
        let causa = aire<=0 ? "El aire ya no es respirable." :
                    agua<=0 ? "Se agotó toda el agua disponible." :
                    poli<=0 ? "Desaparecieron todos los polinizadores." :
                    "El humedal fue destruido completamente.";

        if(confirm(`💔 FIN DEL JUEGO\n\n${causa}\n¿Quieres intentarlo de nuevo cuidando el medio ambiente?`)) location.reload();
    }
}