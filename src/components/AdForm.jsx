import { useState } from "react";

export default function AdForm() {
  const [campaignName, setCampaignName] = useState("");
  const [objective, setObjective] = useState("");
  const [adText, setAdText] = useState("");
  const [cta, setCta] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!campaignName || campaignName.length < 3) {
      newErrors.campaignName = "Campaign name must be at least 3 characters";
    }

    if (!objective) {
      newErrors.objective = "Objective is required";
    }

    if (!adText) {
      newErrors.adText = "Ad text is required";
    } else if (adText.length > 100) {
      newErrors.adText = "Ad text cannot exceed 100 characters";
    }

    if (!cta) {
      newErrors.cta = "CTA is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    alert("Basic Ad details validated ✅");
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Create Ad</h3>

      <div>
        <input
          placeholder="Campaign Name"
          value={campaignName}
          onChange={(e) => setCampaignName(e.target.value)}
        />
        {errors.campaignName && (
          <p style={{ color: "red" }}>{errors.campaignName}</p>
        )}
      </div>

      <div>
        <select value={objective} onChange={(e) => setObjective(e.target.value)}>
          <option value="">Select Objective</option>
          <option value="Traffic">Traffic</option>
          <option value="Conversions">Conversions</option>
        </select>
        {errors.objective && (
          <p style={{ color: "red" }}>{errors.objective}</p>
        )}
      </div>

      <div>
        <textarea
          placeholder="Ad Text (max 100 chars)"
          value={adText}
          onChange={(e) => setAdText(e.target.value)}
        />
        {errors.adText && (
          <p style={{ color: "red" }}>{errors.adText}</p>
        )}
      </div>

      <div>
        <input
          placeholder="CTA (e.g. Shop Now)"
          value={cta}
          onChange={(e) => setCta(e.target.value)}
        />
        {errors.cta && <p style={{ color: "red" }}>{errors.cta}</p>}
      </div>

      <button onClick={handleSubmit}>Validate Ad</button>
    </div>
  );
}
