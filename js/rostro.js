
let faceMesh;
let video;
let faces = [];

let tipoRostro = "";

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

// Configurar cámara y canvas
function setup() {

    createCanvas(640, 480).parent("canvas-rostro");

    background(240);

    video = createCapture(VIDEO);
    video.size(640, 480);
    video.hide();

    const selector = document.getElementById("tipo-rostro");

    tipoRostro = selector.value;

    selector.addEventListener("change", function() {
        tipoRostro = this.value;
        console.log("Parte seleccionada:", tipoRostro);
    });

    faceMesh.detectStart(video, gotFaces);
}

// Dibujar cámara y detecciones
function draw() {

    if (!video) return;

    image(video, 0, 0, width, height);

    if (faces.length > 0) {

        let face = faces[0];

        // OJOS: color azul
        if (tipoRostro === "ojos") {

            dibujarRectangulo(face.leftEye, 0, 150, 255);
            dibujarRectangulo(face.rightEye, 0, 150, 255);

            if (face.leftEye) {
                drawPartsKeypoints(face.leftEye.keypoints, 0, 150, 255);
            }

            if (face.rightEye) {
                drawPartsKeypoints(face.rightEye.keypoints, 0, 150, 255);
            }
        }

        // BOCA: color rojo
        if (tipoRostro === "boca" && face.lips) {

            dibujarRectangulo(face.lips, 255, 50, 50);

            drawPartsKeypoints(face.lips.keypoints, 255, 50, 50);
        }

        // ROSTRO: color verde
        if (tipoRostro === "rostro") {

            dibujarRectangulo(face.box, 0, 255, 0);

            drawPartsKeypoints(face.keypoints, 0, 255, 0);
        }

        document.getElementById("estado").textContent =
            "Rostro detectado correctamente";

    } else {

        document.getElementById("estado").textContent =
            "Buscando rostro...";
    }
}

// Dibujar rectángulos
function dibujarRectangulo(parte, r, g, b) {

    if (!parte) return;

    fill(r, g, b, 50);
    stroke(r, g, b);
    strokeWeight(2);

    rect(parte.x, parte.y, parte.width, parte.height);
}

// Dibujar puntos de referencia
function drawPartsKeypoints(puntos, r, g, b) {

    if (!puntos || puntos.length === 0) return;

    fill(r, g, b);
    noStroke();

    for (let i = 0; i < puntos.length; i++) {

        let punto = puntos[i];

        circle(punto.x, punto.y, 5);
    }
}

// Recibir resultados de FaceMesh
function gotFaces(results) {

    faces = results;
}
