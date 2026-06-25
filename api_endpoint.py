from flask import Flask, jsonify, request
import random
import time

app = Flask(__name__)

# Simulazione dati macro reali (in produzione questi verrebbero da API esterne)
MACRO_NODES = {
    "vix": {"value": 28.4, "weight": 0.22, "status": "ELEVATED"},
    "yield_curve": {"value": "INVERTED", "weight": 0.18, "status": "ALERT"},
    "fed_stance": {"value": "HAWKISH", "weight": 0.15, "status": "NEUTRAL"},
    "credit_spreads": {"value": "WIDENING", "weight": 0.14, "status": "ALERT"}
}

@app.route('/api/v1/regime', methods=['GET'])
def get_regime():
    """Restituisce il regime macroeconomico corrente"""
    start_time = time.time()

    # Logica di classificazione regime (semplificata per demo)
    if MACRO_NODES["vix"]["value"] > 25 and MACRO_NODES["yield_curve"]["value"] == "INVERTED":
        regime = "HIGH_VOLATILITY"
        confidence = 0.91
        risk_score = 0.82
        contextual_label = "Regime di alta volatilità sistemica. Priorità difensiva."
    else:
        regime = "NEUTRAL"
        confidence = 0.75
        risk_score = 0.35
        contextual_label = "Regime neutro. Mantenere allocazione standard."

    elapsed_ms = int((time.time() - start_time) * 1000)

    return jsonify({
        "regime": regime,
        "confidence": confidence,
        "risk_score": risk_score,
        "signals": MACRO_NODES,
        "contextual_label": contextual_label,
        "timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "ttl_seconds": 60,
        "latency_ms": elapsed_ms
    })

@app.route('/api/v1/portfolio/vulnerability', methods=['POST'])
def portfolio_vulnerability():
    """Calcola la vulnerabilità del portafoglio nel regime corrente"""
    data = request.get_json() or {}
    positions = data.get("positions", [])

    # Logica semplificata di vulnerabilità
    vulnerability_score = 0.78 if len(positions) > 0 else 0.0

    exposure_breakdown = {}
    for pos in positions:
        asset_class = pos.get("asset_class", "unknown")
        weight = pos.get("weight", 0)

        # Sensibilità al regime HIGH_VOLATILITY
        sensitivity_map = {
            "equity_growth":   {"regime_sensitivity": "HIGH",    "score": 0.84},
            "fixed_income_hy": {"regime_sensitivity": "HIGH",    "score": 0.79},
            "cash":            {"regime_sensitivity": "LOW",     "score": 0.05},
            "bonds_ig":        {"regime_sensitivity": "MEDIUM",  "score": 0.45}
        }

        exposure_breakdown[asset_class] = sensitivity_map.get(
            asset_class,
            {"regime_sensitivity": "UNKNOWN", "score": 0.5}
        )

    suggested_ux = "contextual_banner_high_risk" if vulnerability_score > 0.7 else "standard_view"

    return jsonify({
        "vulnerability_score": vulnerability_score,
        "regime": "HIGH_VOLATILITY",
        "exposure_breakdown": exposure_breakdown,
        "suggested_ux_response": suggested_ux
    })

if __name__ == '__main__':
    print("=" * 60)
    print("MacroContext API v1.0")
    print("=" * 60)
    print("Server in avvio su http://localhost:5000")
    print("Premi Ctrl+C per fermare il server")
    print("=" * 60)

    app.run(debug=True, host='0.0.0.0', port=5000)
