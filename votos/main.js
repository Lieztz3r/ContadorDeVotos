var updateCount = 0;
var mesasTotal = 40900;
var mesasEscrutadas = 0;
var johnVotes = 0;
var janeVotes = 0;
var votosNulos = 0;
var votosBlanco = 0;

var mesasHistory = [];
var johnVotesHistory = [];
var janeVotesHistory = [];
var updateNumbers = [];

var mesasChart, johnChart, janeChart;

function formatNumber(num) {
    return Math.floor(num).toLocaleString('es-CL');
}

function formatTime() {
    var now = new Date();
    return now.toLocaleTimeString('es-CL');
}

function showCandidate(candidate) {
    document.querySelectorAll('.tab-button').forEach(function(btn) {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.candidate-detail').forEach(function(detail) {
        detail.classList.remove('active');
    });

    event.target.classList.add('active');
    document.getElementById(candidate + '-detail').classList.add('active');
}

function initCharts() {
    var mesasCanvas = document.getElementById('mesasChart');
    var johnCanvas = document.getElementById('johnChart');
    var janeCanvas = document.getElementById('janeChart');

    mesasChart = mesasCanvas.getContext('2d');
    johnChart = johnCanvas.getContext('2d');
    janeChart = janeCanvas.getContext('2d');
}

function drawChart(ctx, canvas, data, color, label, maxY) {
    var w = canvas.width;
    var h = canvas.height;
    var padding = 60;
    var chartW = w - padding * 2;
    var chartH = h - padding * 2;

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#e9ecef';
    ctx.lineWidth = 1;
    for (var i = 0; i <= 5; i++) {
        var y = padding + (chartH / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(w - padding, y);
        ctx.stroke();

        ctx.fillStyle = '#6c757d';
        ctx.font = '12px -apple-system, sans-serif';
        ctx.textAlign = 'right';
        var labelVal = maxY - (maxY / 5) * i;
        ctx.fillText(formatNumber(labelVal), padding - 10, y + 4);
    }

    ctx.strokeStyle = '#495057';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, h - padding);
    ctx.lineTo(w - padding, h - padding);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, h - padding);
    ctx.stroke();

    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 14px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Actualizaciones', w / 2, h - 20);

    ctx.save();
    ctx.translate(20, h / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(label, 0, 0);
    ctx.restore();

    if (data.length < 2) return;

    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();

    for (var i = 0; i < data.length; i++) {
        var x = padding + (chartW / (data.length - 1)) * i;
        var y = h - padding - (data[i] / maxY) * chartH;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();

    ctx.fillStyle = color;
    for (var i = 0; i < data.length; i++) {
        var x = padding + (chartW / (data.length - 1)) * i;
        var y = h - padding - (data[i] / maxY) * chartH;

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    if (data.length > 0) {
        var lastX = padding + chartW;
        var lastY = h - padding - (data[data.length - 1] / maxY) * chartH;

        ctx.fillStyle = color;
        ctx.font = 'bold 14px -apple-system, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(formatNumber(data[data.length - 1]), lastX + 10, lastY + 4);
    }
}

function drawMultiLineChart(ctx, canvas, datasets, maxY) {
    var w = canvas.width;
    var h = canvas.height;
    var padding = 60;
    var chartW = w - padding * 2;
    var chartH = h - padding * 2;

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#e9ecef';
    ctx.lineWidth = 1;
    for (var i = 0; i <= 5; i++) {
        var y = padding + (chartH / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(w - padding, y);
        ctx.stroke();

        ctx.fillStyle = '#6c757d';
        ctx.font = '12px -apple-system, sans-serif';
        ctx.textAlign = 'right';
        var labelVal = maxY - (maxY / 5) * i;
        ctx.fillText(formatNumber(labelVal), padding - 10, y + 4);
    }

    ctx.strokeStyle = '#495057';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, h - padding);
    ctx.lineTo(w - padding, h - padding);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, h - padding);
    ctx.stroke();

    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 14px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Actualizaciones', w / 2, h - 20);

    ctx.save();
    ctx.translate(20, h / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Votos', 0, 0);
    ctx.restore();

    for (var d = 0; d < datasets.length; d++) {
        var data = datasets[d].data;
        var color = datasets[d].color;
        var label = datasets[d].label;

        if (data.length < 2) continue;

        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();

        for (var i = 0; i < data.length; i++) {
            var x = padding + (chartW / (data.length - 1)) * i;
            var y = h - padding - (data[i] / maxY) * chartH;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();

        ctx.fillStyle = color;
        for (var i = 0; i < data.length; i++) {
            var x = padding + (chartW / (data.length - 1)) * i;
            var y = h - padding - (data[i] / maxY) * chartH;

            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
        }

        if (data.length > 0) {
            var lastX = padding + chartW;
            var lastY = h - padding - (data[data.length - 1] / maxY) * chartH;

            ctx.fillStyle = color;
            ctx.font = 'bold 12px -apple-system, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(label + ': ' + formatNumber(data[data.length - 1]), lastX + 10, lastY + 4);
        }
    }

    var legendY = padding - 20;
    var legendX = padding;
    for (var d = 0; d < datasets.length; d++) {
        ctx.fillStyle = datasets[d].color;
        ctx.fillRect(legendX, legendY, 15, 15);

        ctx.fillStyle = '#2c3e50';
        ctx.font = 'bold 12px -apple-system, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(datasets[d].label, legendX + 20, legendY + 12);

        legendX += 120;
    }
}

function calculatePrediction() {
    var totalVotes = johnVotes + janeVotes;
    if (totalVotes === 0 || mesasEscrutadas < 100) {
        document.getElementById('predictedWinner').textContent = 'Datos insuficientes';
        document.getElementById('confidenceBar').style.width = '0%';
        document.getElementById('confidenceText').textContent = '0%';
        document.getElementById('statisticalFormula').textContent = 'Se requieren al menos 100 mesas escrutadas para predicción confiable.';
        return;
    }

    var johnPercent = johnVotes / totalVotes;
    var janePercent = janeVotes / totalVotes;
    var voteDiff = Math.abs(johnVotes - janeVotes);

    var avgVotesPerMesa = totalVotes / mesasEscrutadas;
    var mesasRemaining = mesasTotal - mesasEscrutadas;
    var estimatedRemainingVotes = Math.floor(mesasRemaining * avgVotesPerMesa);

    var leader = johnVotes > janeVotes ? 'John Doe' : 'Jane Doe';
    var leaderVotes = Math.max(johnVotes, janeVotes);
    var trailerVotes = Math.min(johnVotes, janeVotes);

    var requiredMarginForTrailer = (voteDiff + 1) / estimatedRemainingVotes;

    var n = totalVotes;
    var p = leaderVotes / totalVotes;
    var stdError = Math.sqrt(p * (1 - p) / n);
    var marginOfError = 1.96 * stdError;

    var percentScrutinized = mesasEscrutadas / mesasTotal;
    var confidence = 50;

    if (percentScrutinized > 0.05) {
        var baseConfidence = Math.min(95, 50 + (percentScrutinized * 60));
        var marginFactor = Math.min(1, voteDiff / (estimatedRemainingVotes * 0.5));
        confidence = baseConfidence * (0.7 + 0.3 * marginFactor);

        if (requiredMarginForTrailer > 0.7) {
            confidence = Math.min(99, confidence * 1.2);
        }
    }

    var impossibilityThreshold = estimatedRemainingVotes > 0 ? voteDiff / estimatedRemainingVotes : 0;
    if (impossibilityThreshold > 1) {
        confidence = 99.9;
    }

    document.getElementById('predictedWinner').textContent = leader;
    document.getElementById('confidenceBar').style.width = confidence.toFixed(1) + '%';
    document.getElementById('confidenceText').textContent = confidence.toFixed(1) + '%';

    document.getElementById('voteDifference').textContent = formatNumber(voteDiff);
    document.getElementById('remainingVotes').textContent = formatNumber(estimatedRemainingVotes);
    document.getElementById('requiredMargin').textContent = (requiredMarginForTrailer * 100).toFixed(2) + '%';
    document.getElementById('confidenceInterval').textContent = '±' + (marginOfError * 100).toFixed(2) + '%';

    var formula = '';
    formula += 'Análisis Estadístico:\n';
    formula += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n';
    formula += 'Votos contados: ' + formatNumber(totalVotes) + ' (' + (percentScrutinized * 100).toFixed(1) + '% mesas)\n';
    formula += 'Diferencia actual: ' + formatNumber(voteDiff) + ' votos\n';
    formula += 'Votos restantes: ~' + formatNumber(estimatedRemainingVotes) + '\n\n';

    if (estimatedRemainingVotes > 0) {
        formula += 'Para que ' + (leader === 'John Doe' ? 'Jane Doe' : 'John Doe') + ' alcance:\n';
        formula += 'Necesita: ' + (requiredMarginForTrailer * 100).toFixed(1) + '% de votos restantes\n\n';

        if (requiredMarginForTrailer > 0.7) {
            formula += '⚠️ Matemáticamente muy improbable\n';
        } else if (requiredMarginForTrailer > 1) {
            formula += '❌ Matemáticamente imposible\n';
        }
    }

    formula += '\nError estándar: ±' + (stdError * 100).toFixed(2) + '%\n';
    formula += 'IC 95%: ' + ((p - marginOfError) * 100).toFixed(2) + '% - ' + ((p + marginOfError) * 100).toFixed(2) + '%';

    document.getElementById('statisticalFormula').textContent = formula;
}

function generateRandomIncrement() {
    var mesasIncrement = Math.floor(Math.random() * 400) + 100;
    mesasEscrutadas = Math.min(mesasEscrutadas + mesasIncrement, mesasTotal);

    var votesPerMesa = 280 + Math.random() * 40;
    var newVotes = Math.floor(mesasIncrement * votesPerMesa);

    var johnSplit = 0.42 + Math.random() * 0.08;
    var janeSplit = 1 - johnSplit;

    johnVotes += Math.floor(newVotes * johnSplit);
    janeVotes += Math.floor(newVotes * janeSplit);

    votosNulos += Math.floor(newVotes * (0.05 + Math.random() * 0.02));
    votosBlanco += Math.floor(newVotes * (0.01 + Math.random() * 0.01));
}

function updateUI() {
    generateRandomIncrement();
    updateCount++;

    mesasHistory.push(mesasEscrutadas);
    johnVotesHistory.push(johnVotes);
    janeVotesHistory.push(janeVotes);
    updateNumbers.push(updateCount);

    var totalVotes = johnVotes + janeVotes;
    var johnPercent = totalVotes > 0 ? (johnVotes / totalVotes * 100) : 0;
    var janePercent = totalVotes > 0 ? (janeVotes / totalVotes * 100) : 0;
    var mesasPercent = (mesasEscrutadas / mesasTotal * 100);

    document.getElementById('mesasEscrutadas').textContent = formatNumber(mesasEscrutadas);
    document.getElementById('mesasTotales').textContent = formatNumber(mesasTotal);
    document.getElementById('porcentajeEscrutado').textContent = mesasPercent.toFixed(2) + '%';

    document.getElementById('john-percentage').textContent = johnPercent.toFixed(2) + '%';
    document.getElementById('jane-percentage').textContent = janePercent.toFixed(2) + '%';

    if (totalVotes > 0) {
        if (johnVotes > janeVotes) {
            document.getElementById('john-winner').style.display = 'block';
            document.getElementById('jane-winner').style.display = 'none';
        } else {
            document.getElementById('john-winner').style.display = 'none';
            document.getElementById('jane-winner').style.display = 'block';
        }
    }

    var validamenteEmitidos = johnVotes + janeVotes;
    var totalVotacion = validamenteEmitidos + votosNulos + votosBlanco;

    document.getElementById('votosValidos').textContent = formatNumber(validamenteEmitidos);
    document.getElementById('votosNulos').textContent = formatNumber(votosNulos);
    document.getElementById('votosBlanco').textContent = formatNumber(votosBlanco);
    document.getElementById('totalVotacion').textContent = formatNumber(totalVotacion);

    document.getElementById('lastUpdate').textContent = formatTime();
    document.getElementById('updateCount').textContent = updateCount;

    calculatePrediction();

    var maxVotes = Math.max(johnVotes, janeVotes) * 1.1;

    drawMultiLineChart(mesasChart, document.getElementById('mesasChart'), [
        { data: johnVotesHistory, color: '#4facfe', label: 'John Doe' },
        { data: janeVotesHistory, color: '#fa709a', label: 'Jane Doe' }
    ], maxVotes);

    drawChart(johnChart, document.getElementById('johnChart'),
             johnVotesHistory, '#4facfe', 'Votos', maxVotes);
    drawChart(janeChart, document.getElementById('janeChart'),
             janeVotesHistory, '#fa709a', 'Votos', maxVotes);

    if (mesasEscrutadas >= mesasTotal) {
        clearInterval(updateInterval);
        console.log('Escrutinio completo!');
    }
}

initCharts();
var updateInterval = setInterval(updateUI, 2000);
updateUI();