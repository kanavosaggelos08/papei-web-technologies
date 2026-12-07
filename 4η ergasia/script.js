let apothiki = [0, 0, 0, 0, 0, 0];


function kataxorisi() {
    const ypo = Number(document.getElementById("arithmosypo").value);
    const posothta = Number(document.getElementById("apothema").value);
    
    if (ypo > 0 && ypo < 6 && posothta > 0) {
        const uparxeiHdh = document.getElementById("pos-" + ypo) !== null;
        apothiki[ypo] += posothta;

        if (uparxeiHdh) {
            document.getElementById("pos-" + ypo).textContent = apothiki[ypo];
            document.getElementById("row-" + ypo).style.backgroundColor = "";
        } else {
            document.getElementById("apothikibody").innerHTML +=
                '<tr id="row-' + ypo + '">' +
                    '<td>' + ypo + 'ο υποκατάστημα</td>' +
                    '<td id="pos-' + ypo + '">' + apothiki[ypo] + '</td>' +
                '</tr>';
        }
    } else {
        alert("Παρακαλώ επιλέξτε υποκατάστημα και εισάγετε έγκυρη θετική ποσότητα.");
    }
}

document.getElementById("button").addEventListener("click", kataxorisi);

function agora() {
    const ypo = Number(document.getElementById("pelathsupo").value);
    const zitisi = Number(document.getElementById("posothtaagoras").value);
    const errorSpan = document.getElementById("errormsg");
    errorSpan.textContent = "";

    if (ypo > 0 && ypo < 6 && zitisi > 0) {
        if (apothiki[ypo] >= zitisi) {
             apothiki[ypo] -= zitisi;
             document.getElementById("pos-" + ypo).textContent = apothiki[ypo]; 
        } else if (apothiki[ypo] > 0) {
            let ypirxan = apothiki[ypo];
            apothiki[ypo] = 0;
            document.getElementById("pos-" + ypo).textContent = apothiki[ypo];
            if ( ypirxan>1){
                  alert("Αγοράστηκαν μόνο " + ypirxan + " τεμάχια, καθώς δεν υπήρχε επαρκές απόθεμα.");
            }
            else{
                  alert("Αγοράστηκε μόνο " + ypirxan + " τεμάχιο, καθώς δεν υπήρχε επαρκές απόθεμα.");
            }
            document.getElementById("row-" + ypo).style.backgroundColor = "#f87171";
        } else {
            errorSpan.textContent = "Δεν υπάρχει απόθεμα για αυτό το υποκατάστημα.";
        }
    } else {
        alert("Παρακαλώ επιλέξτε υποκατάστημα και έγκυρη ποσότητα αγοράς.");
    }
}

document.getElementById("button2").addEventListener("click", agora);