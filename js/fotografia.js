
let handPose;
let video;
let hands = [];

let fotografiaGuardada = false;

let distanciaMaxima = 80;

// Cargar modelo
function preload() {

    console.log("Cargando modelo HandPose...");

    handPose = ml5.handPose();
}

// Configurar cámara
function setup() {

    createCanvas(640, 480).parent("canvas-fotografia");

    background(240);

    video = createCapture(VIDEO);
    video.size(640, 480);
    video.hide();

    console.log("Modelo HandPose listo");

    handPose.detectStart(video, gotHands);
}

// Dibujar cámara y línea
function draw() {

    if (!video) return;

    image(video, 0, 0, width, height);

    if (hands.length >= 2) {

        let dedo1 = hands[0].index_finger_tip;
        let dedo2 = hands[1].index_finger_tip;

        // Mostrar puntas de los dedos
        fill(255, 0, 0);
        noStroke();

        circle(dedo1.x, dedo1.y, 12);
        circle(dedo2.x, dedo2.y, 12);

        // Dibujar línea entre los índices
        stroke(0, 150, 255);
        strokeWeight(5);

        line(dedo1.x, dedo1.y, dedo2.x, dedo2.y);

        // Calcular distancia
        let distancia = dist(
            dedo1.x, dedo1.y,
            dedo2.x, dedo2.y
        );

        // Mostrar distancia
        document.getElementById("estado").textContent =
            "Distancia entre dedos: " + distancia.toFixed(0) + " px";

        // Tomar fotografía
        if (distancia < distanciaMaxima && !fotografiaGuardada) {

            // Dibujar marco
            noFill();
            stroke(255);
            strokeWeight(25);
            rect(12, 12, width - 24, height - 24);

            saveCanvas("fotografia", "png");

            fotografiaGuardada = true;

            document.getElementById("estado").textContent =
                "¡Fotografía guardada correctamente!";
        }

        // Preparar siguiente captura
        if (distancia >= distanciaMaxima) {

            fotografiaGuardada = false;
        }

    } else {

        document.getElementById("estado").textContent =
            "Manos detectadas: " + hands.length +
            ". Muestra ambas manos frente a la cámara";
    }
}

// Recibir resultados
function gotHands(results) {

    hands = results;
}
