
let identificadorRostro = new p5((p) => {

    let faceMesh;
    let video;
    let faces = [];

    let tipoRostro = "";

    let options = {
        maxFaces: 1,
        refineLandmarks: false,
        flipHorizontal: false
    };

    // Cargar FaceMesh antes de ejecutar setup
    p.preload = function() {
        console.log("Cargando modelo FaceMesh...");
        faceMesh = ml5.faceMesh(options);
    };

    // Configurar cámara y canvas
    p.setup = function() {

        let canvas = p.createCanvas(640, 480);
        canvas.parent("canvas-rostro");

        console.log("Modelo FaceMesh listo");

        video = p.createCapture(p.VIDEO);
        video.size(640, 480);
        video.hide();

        //Obtener el selector
        const selector = document.getElementById("tipo-rostro")

        tipoRostro = selector.value

        selector.addEventListener("change", function() {
            tipoRostro = this.value;
            console.log("Parte seleccionada:", tipoRostro);
        });

        // Iniciar detección
        faceMesh.detectStart(video, gotFaces);
        };

    // Dibujar cámara y detecciones
    
    
    p.draw = function() {

        if (!video) return;

        p.image(video, 0, 0, p.width, p.height);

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
        }
    };



    // Dibujar rectángulos 
    function dibujarRectangulo(parte, r, g, b) {

        if (!parte) return;

        p.fill(r, g, b);
        p.stroke(0);
        p.strokeWeight(1);

        p.rect(
            parte.x,
            parte.y,
            parte.width,
            parte.height
        );
    }


    // Dibujar puntos de referencia
    function drawPartsKeypoints(puntos) {

        if (!puntos || puntos.length === 0) return;

        p.fill(0, 255, 0);
        
        for (let i = 0; i < puntos.length; i++) {
            let punto = puntos[i];
            p.circle(
                punto.x,
                punto.y,
                5
            );
        }
    }


    // Recibir resultados de FaceMesh
    function gotFaces(results) {
        faces = results;
    }

});
