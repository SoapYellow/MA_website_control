from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
from bayes_hr_model import HRInfluenceModel
from datetime import datetime

app = Flask(__name__)
CORS(app)

GANTT_FILE = "gantt_data.json"
HR_FILE = "hr_data.json"

def timestamp_to_str(ts):
    return datetime.fromtimestamp(ts / 1000).strftime("%Y-%m-%d %H:%M:%S")


@app.route("/api/range", methods=["POST"])
def handle_range():
    try:
        x_range = request.get_json()
        min_ts = x_range.get("min")
        max_ts = x_range.get("max")

        if min_ts is None or max_ts is None:
            return jsonify(success=False, message="Invalid xRange."), 400

        if not os.path.exists(GANTT_FILE) or not os.path.exists(HR_FILE):
            return jsonify(success=False, message="Required data files not found."), 404

        with open(GANTT_FILE, "r") as f1, open(HR_FILE, "r") as f2:
            gantt_data = json.load(f1)
            hr_data = json.load(f2)

        # Filter Gantt and HR data in range
        intersecting_records = [
            task for task in gantt_data
            if task["y"][1] >= min_ts and task["y"][0] <= max_ts
        ]
        hr_in_range = [d for d in hr_data if min_ts <= d["x"] <= max_ts]

        # Run model
        model = HRInfluenceModel(hr_in_range, intersecting_records)
        results = model.get_influential_factors()

        # Return top 5
        top_5 = sorted(results, key=lambda x: x.get("mean_hr", 0), reverse=True)[:5]

        return jsonify({
                "success": True,
                "message": f"{len(intersecting_records)} records found.",
                "count": len(intersecting_records),
                "duration_sec": (max_ts - min_ts) // 1000,
                "start_time": timestamp_to_str(min_ts),
                "end_time": timestamp_to_str(max_ts),
                "top_5": top_5
            })

    except Exception as e:
        return jsonify(success=False, message=f"Server error: {str(e)}"), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
