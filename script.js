const diseases = {
    "African Swine Fever": [
        "fever", "sudden_death", "skin_discoloration", "bleeding",
        "loss_appetite", "diarrhea", "vomiting", "enlarged_lymph"
    ],

    "PRRS": [
        "abortions", "weak_piglets", "fever", "respiratory_distress",
        "coughing", "loss_appetite", "weight_loss"
    ],

    "Swine Influenza": [
        "coughing", "sneezing", "fever", "nasal_discharge",
        "respiratory_distress", "loss_appetite", "weight_loss"
    ],

    "PCV2": [
        "weight_loss", "pale_skin", "respiratory_distress",
        "diarrhea", "enlarged_lymph", "jaundice", "loss_appetite"
    ],

    "Mycoplasma (Enzootic Pneumonia)": [
        "dry_cough", "respiratory_distress", "weight_loss",
        "loss_appetite", "coughing", "fever", "secondary_infection"
    ],

    "Lawsonia (Ileitis)": [
        "diarrhea", "weight_loss", "abdominal_pain", "lethargy",
        "loss_appetite", "variable_fever", "sudden_death"
    ],

    "Erysipelas": [
        "fever", "diamond_skin", "lameness", "sudden_death",
        "loss_appetite", "skin_discoloration", "respiratory_distress"
    ]
};

document.getElementById("identify").addEventListener("click", () => {
    const checked = Array.from(document.querySelectorAll("input[type=checkbox]:checked"))
                         .map(x => x.value);

    const result = [];

    Object.keys(diseases).forEach(d => {
        const signs = diseases[d];
        const match = signs.filter(s => checked.includes(s)).length;
        const accuracy = (match / signs.length * 100).toFixed(1);

        result.push({disease: d, match, accuracy});
    });

    result.sort((a,b) => b.accuracy - a.accuracy);

    let html = `<h3>Most Likely Disease: <span class="red-flag">${result[0].disease}</span> (${result[0].accuracy}%)</h3><hr>`;

    html += "<h4>Full Ranking:</h4>";
    result.forEach(r => {
        html += `<p><strong>${r.disease}</strong> – ${r.match} matching signs (${r.accuracy}%)</p>`;
    });

    document.getElementById("output").innerHTML = html;
});

document.getElementById("clear").addEventListener("click", () => {
    document.querySelectorAll("input[type=checkbox]").forEach(cb => cb.checked = false);
    document.getElementById("output").innerHTML = "";
});
