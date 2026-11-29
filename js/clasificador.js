
let clasificador = new p5((p) => {

    let classifier;
    let img;
    let label = "";
    let confidence = "";
    let clasificando = false;

    // Crear el canvas y cargar MobileNet
    p.setup = async function() {
        p.createCanvas(400, 400).parent("canvas-clasificador");

        classifier = await ml5.imageClassifier("MobileNet");

        console.log("Modelo MobileNet cargado");
    };

    // Seleccionar una imagen
    window.seleccionarImagen = async function(nombre) {

        if (clasificando) return;
        if (!classifier) return;

        clasificando = true;

        console.log("Imagen seleccionada:", nombre);

        img = await new Promise((resolve, reject) => {
            p.loadImage(
                "img/" + nombre,
                imagen => resolve(imagen),
                error => reject(error)
            );
        });

        label = "";
        confidence = "";

        document.getElementById("label").textContent =
            "Identificación: Analizando...";

        document.getElementById("confidence").textContent =
            "Confianza: --";

        p.background(240);
        p.image(img, 0, 0, p.width, p.height);

        classifier.classify(img, gotResult);
    };

    // Recibir el resultado de MobileNet
    function gotResult(results) {

        console.log(results);

        label = results[0].label;

        confidence =
            p.nf(results[0].confidence * 100, 0, 2) + "%";

        document.getElementById("label").textContent =
            "Identificación: " + label;

        document.getElementById("confidence").textContent =
            "Confianza: " + confidence;

        clasificando = false;
    }

});
