// Funció per calcular la Palanca
function calcularPalanca() {
    // 1. Obtenir els valors dels inputs
    const Fr = parseFloat(document.getElementById('Fr_pal').value);
    const dr = parseFloat(document.getElementById('dr_pal').value);
    const dp = parseFloat(document.getElementById('dp_pal').value);

    // 2. Comprovació de seguretat
    if (dp <= 0 || dr <= 0 || Fr <= 0) {
        alert("Si us plau, introdueix valors positius.");
        return;
    }

    // 3. Fórmula: Fp = (Fr * dr) / dp
    const Fp = (Fr * dr) / dp;

    // 4. Mostrar resultat arrodonit
    document.getElementById('res_pal').innerText = Fp.toFixed(2);
}

// Funció per calcular la Politja (Polispast)
function calcularPolitja() {
    const R = parseFloat(document.getElementById('R_pol').value);
    const n = parseFloat(document.getElementById('n_pol').value);

    if (R <= 0 || n < 0) {
        alert("Si us plau, introdueix valors vàlids.");
        return;
    }

    // Si n=0, és una politja fixa, F = R.
    let F;
    if (n === 0) {
        F = R;
    } else {
        // Fórmula Polispast: F = R / (2 * n)
        F = R / (2 * n);
    }

    document.getElementById('res_pol').innerText = F.toFixed(2);
}

// Funció per calcular el Pla Inclinat
function calcularPlaInclinat() {
    const R = parseFloat(document.getElementById('R_pla').value);
    const h = parseFloat(document.getElementById('h_pla').value);
    const L = parseFloat(document.getElementById('L_pla').value);

    if (R <= 0 || h <= 0 || L <= 0 || L < h) {
        alert("Valors vàlids necessaris. La longitud L ha de ser més gran o igual que l'alçada h.");
        return;
    }

    // Fórmula: F = (R * h) / L
    const F = (R * h) / L;

    document.getElementById('res_pla').innerText = F.toFixed(2);
}