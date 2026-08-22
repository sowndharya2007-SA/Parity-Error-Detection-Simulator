let transmittedData = "";

function generateParity() {
    const data = document.getElementById("data").value;
    const type = document.getElementById("parity").value;

    if (!/^[01]+$/.test(data)) {
        alert("Please enter only binary values (0 and 1)");
        return;
    }

    const ones = (data.match(/1/g) || []).length;

    let parityBit;

    if (type === "even") {
        parityBit = ones % 2;
    } else {
        parityBit = ones % 2 === 0 ? 1 : 0;
    }

    transmittedData = data + parityBit;

    document.getElementById("original").textContent = data;
    document.getElementById("parityBit").textContent = parityBit;
    document.getElementById("transmitted").textContent = transmittedData;

    document.getElementById("received").textContent = "-";
    document.getElementById("result").textContent = "";
}

function introduceError() {
    if (!transmittedData) {
        alert("Generate parity first!");
        return;
    }

    let bits = transmittedData.split("");

    const position = Math.floor(Math.random() * bits.length);

    bits[position] = bits[position] === "0" ? "1" : "0";
    document.getElementById("errorPosition").textContent = position + 1;

    const receivedData = bits.join("");

    document.getElementById("received").textContent = receivedData;

    const ones = (receivedData.match(/1/g) || []).length;
    const type = document.getElementById("parity").value;

    let errorDetected;

    if (type === "even") {
        errorDetected = ones % 2 !== 0;
    } else {
        errorDetected = ones % 2 === 0;
    }

    if (errorDetected) {
        document.getElementById("result").textContent =
            "❌ Transmission Error Detected";
    } else {
        document.getElementById("result").textContent =
            "✅ No Transmission Error Detected";
    }
}