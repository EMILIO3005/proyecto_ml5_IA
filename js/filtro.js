
let faceMesh;
let video;
let faces = [];

let filtroActivo = false;

let options = {
    maxFaces: 1,
    refineLandmarks: false,
    flipHorizontal: false
};

// Cargar modelo
async function preload() {

    console.log("Cargando modelo FaceMesh...");

    faceMesh = await ml5.faceMesh(options);

    console.log("Modelo FaceMesh listo");
}

// Configurar cámara
function setup() {

    createCanvas(640, 480).parent("canvas-filtro");

    background(240);

    video = createCapture(VIDEO);
    video.size(640, 480);
    video.hide();

    faceMesh.detectStart(video, gotFaces);
}

// Dibujar cámara y filtro
function draw() {

    if (!video) return;

    image(video, 0, 0, width, height);

    if (faces.length > 0 && filtroActivo) {

        let face = faces[0];

        // Obtener color seleccionado
        let colorSeleccionado = document.getElementById("colorFiltro").value;

        // Dibujar lentes sobre los ojos
        if (face.leftEye && face.rightEye) {

            fill(colorSeleccionado + "B3");
            stroke(colorSeleccionado);
            strokeWeight(3);

            circle(
                face.leftEye.x + face.leftEye.width / 2,
                face.leftEye.y + face.leftEye.height / 2,
                45
            );

            circle(
                face.rightEye.x + face.rightEye.width / 2,
                face.rightEye.y + face.rightEye.height / 2,
                45
            );
        }

        document.getElementById("estado").textContent =
            "Filtro activado";

    } else if (filtroActivo) {

        document.getElementById("estado").textContent =
            "Buscando rostro...";

    } else {

        document.getElementById("estado").textContent =
            "Filtro desactivado";
    }
}

// Activar y desactivar filtro
function alternarFiltro() {

    filtroActivo = !filtroActivo;

    let boton = document.getElementById("btnFiltro");

    if (filtroActivo) {

        boton.innerHTML = '<i class="bi bi-eye-slash"></i> Desactivar filtro';

    } else {

        boton.innerHTML = '<i class="bi bi-eye"></i> Activar filtro';
    }
}

// Recibir resultados
function gotFaces(results) {

    faces = results;
}
