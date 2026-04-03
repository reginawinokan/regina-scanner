function checkScientific() {

    let input = document.getElementById("inputNumber").value.trim();
    let result = document.getElementById("resultText");
    let convert = document.getElementById("convertText");

    // pola notasi ilmiah
    let scientificPattern = /^-?\d+(\.\d+)?\s?(x|×|e|E)\s?10?\^?-?\d+$/;

    // khusus format e 
    let ePattern = /^-?\d+(\.\d+)?[eE]-?\d+$/;

    if (scientificPattern.test(input) || ePattern.test(input)) {
        result.innerHTML = "YES";
        result.className = "result-text yes";
        convert.innerHTML = "";
    } else {
        result.innerHTML = "NO";
        result.className = "result-text no";

        let number = Number(input);

        if (!isNaN(number)) {

            if (number == 0) {
                convert.innerHTML = "Convert: 0 x 10^0";
            } else {
                let exponent = Math.floor(Math.log10(Math.abs(number)));
                let mantissa = number / Math.pow(10, exponent);
                mantissa = mantissa.toFixed(2);

                convert.innerHTML = "Convert: " + mantissa + " x 10^" + exponent;
            }

        } else {
            convert.innerHTML = "Input tidak valid";
        }
    }
}