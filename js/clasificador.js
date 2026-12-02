let classifier;
let img;
let label = "";
let confidence = "";
let clasificando = false;

// Cargar modelo
async function setup() {

    createCanvas(400, 400).parent("canvas-clasificador");

    background(240);
    textAlign(CENTER, CENTER);
    textSize(18);
    fill(80);
    text("Selecciona una imagen", width / 2, height / 2);

    classifier = await ml5.imageClassifier("MobileNet");

    console.log("Modelo MobileNet cargado");
}

// Seleccionar imagen
function seleccionarImagen(nombre) {

    if (!classifier || clasificando) return;

    clasificando = true;

    document.getElementById("label").textContent =
        "Identificación: Analizando...";

    document.getElementById("confidence").textContent =
        "Confianza: --";

    img = loadImage(
        "../img/" + nombre,

        function(imagen) {

            img = imagen;

            console.log("Imagen cargada:", img.width, img.height);

            background(240);
            image(img, 0, 0, width, height);

            classifier.classify(img, gotResult);
        },

        function(error) {

            console.error("Error al cargar imagen:", error);

            document.getElementById("label").textContent =
                "Identificación: Error al cargar imagen";

            clasificando = false;
        }
    );
}

// Recibir resultado
function gotResult(results) {

    console.log(results);

    if (!results || results.length === 0) {
        clasificando = false;
        return;
    }

    label = results[0].label;

    confidence = nf(
        results[0].confidence * 100, 0, 2
    ) + "%";

    document.getElementById("label").textContent =
        "Identificación: " + label;

    document.getElementById("confidence").textContent =
        "Confianza: " + confidence;

    clasificando = false;
}
