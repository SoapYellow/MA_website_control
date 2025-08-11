import json
import math
from collections import defaultdict
from statistics import mean, stdev

class HRInfluenceModel:
    def __init__(self, hr_data, gantt_data):
        self.hr_data = hr_data
        self.gantt_data = gantt_data
        self.influence_stats = self._analyze_influence()

    def _match_hr_to_gantt(self):
        matched = []
        for task in self.gantt_data:
            name = task["x"]
           
            label = task.get("label", task.get("label", "Unknown"))
            start, end = task["y"]

            relevant_hr = [
                point["y"]
                for point in self.hr_data
                if start <= point["x"] <= end
            ]
            if relevant_hr:
                matched.append({
                    "name": name,
                    "label": label,
                    "hr_values": relevant_hr
                })
        return matched

    def _analyze_influence(self):
        matched = self._match_hr_to_gantt()
        grouped = defaultdict(list)

        for entry in matched:
            key = (entry["name"], entry["label"])
            grouped[key].extend(entry["hr_values"])

        influence_stats = []
        for (name, label), values in grouped.items():
            if len(values) >= 2:
                mu = mean(values)
                sigma = stdev(values)
                influence_stats.append({
                    "name": name,
                    "label": label,
                    "mean_hr": round(mu, 2),
                    "std_hr": round(sigma, 2),
                    "count": len(values)
                })

        influence_stats.sort(key=lambda x: x["mean_hr"], reverse=True)
        return influence_stats

    def get_influential_factors(self, top_n=10):
        return self.influence_stats[:top_n]
