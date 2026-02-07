// import { useState } from "react";

// export default function AdForm() {
//   const [campaignName, setCampaignName] = useState("");
//   const [objective, setObjective] = useState("");
//   const [adText, setAdText] = useState("");
//   const [cta, setCta] = useState("");
//   const [errors, setErrors] = useState({});

//   const validate = () => {
//     const newErrors = {};

//     if (!campaignName || campaignName.length < 3) {
//       newErrors.campaignName = "Campaign name must be at least 3 characters";
//     }

//     if (!objective) {
//       newErrors.objective = "Objective is required";
//     }

//     if (!adText) {
//       newErrors.adText = "Ad text is required";
//     } else if (adText.length > 100) {
//       newErrors.adText = "Ad text cannot exceed 100 characters";
//     }

//     if (!cta) {
//       newErrors.cta = "CTA is required";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = () => {
//     if (!validate()) return;
//     alert("Basic Ad details validated ✅");
//   };

//   return (
//     <div style={{ marginTop: "20px" }}>
//       <h3>Create Ad</h3>

//       <div>
//         <input
//           placeholder="Campaign Name"
//           value={campaignName}
//           onChange={(e) => setCampaignName(e.target.value)}
//         />
//         {errors.campaignName && (
//           <p style={{ color: "red" }}>{errors.campaignName}</p>
//         )}
//       </div>

//       <div>
//         <select value={objective} onChange={(e) => setObjective(e.target.value)}>
//           <option value="">Select Objective</option>
//           <option value="Traffic">Traffic</option>
//           <option value="Conversions">Conversions</option>
//         </select>
//         {errors.objective && (
//           <p style={{ color: "red" }}>{errors.objective}</p>
//         )}
//       </div>

//       <div>
//         <textarea
//           placeholder="Ad Text (max 100 chars)"
//           value={adText}
//           onChange={(e) => setAdText(e.target.value)}
//         />
//         {errors.adText && (
//           <p style={{ color: "red" }}>{errors.adText}</p>
//         )}
//       </div>

//       <div>
//         <input
//           placeholder="CTA (e.g. Shop Now)"
//           value={cta}
//           onChange={(e) => setCta(e.target.value)}
//         />
//         {errors.cta && <p style={{ color: "red" }}>{errors.cta}</p>}
//       </div>

//       <button onClick={handleSubmit}>Validate Ad</button>
//     </div>
//   );
// }

import { useState } from "react";
import { validateMusicId } from "../api/mockTikTokApi";
import { submitAd } from "../api/mockTikTokApi";
import ErrorBanner from "./ErrorBanner";

export default function AdForm() {
  const [campaignName, setCampaignName] = useState("");
  const [objective, setObjective] = useState("");
  const [adText, setAdText] = useState("");
  const [cta, setCta] = useState("");

  const [musicOption, setMusicOption] = useState("");
  const [musicId, setMusicId] = useState("");

  const [errors, setErrors] = useState({});
  const [systemError, setSystemError] = useState("");
  const [globalError, setGlobalError] = useState("");

  const validateForm = async () => {
    const newErrors = {};
    setSystemError("");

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

    // 🎵 MUSIC RULES
    if (!musicOption) {
      newErrors.musicOption = "Please select a music option";
    }

    if (musicOption === "none" && objective === "Conversions") {
      newErrors.musicOption = "Music is required when objective is Conversions";
    }

    if (musicOption === "existing" || musicOption === "custom") {
      if (!musicId) {
        newErrors.musicId = "Music ID is required";
      } else {
        try {
          await validateMusicId(musicId);
        } catch (err) {
          newErrors.musicId = err;
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    const isValid = await validateForm();
    if (!isValid) return;

    try {
      await submitAd(localStorage.getItem("tiktok_token"), { campaignName });

      alert("🎉 Ad submitted successfully!");
    } catch (err) {
      setGlobalError(err);
    }
  };

  const generateCustomMusicId = () => {
    const id = "valid_custom_" + Math.floor(Math.random() * 10000);
    setMusicId(id);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Create Ad</h3>
      <ErrorBanner message={globalError} />

      {/* Campaign */}
      <input
        placeholder="Campaign Name"
        value={campaignName}
        onChange={(e) => setCampaignName(e.target.value)}
      />
      {errors.campaignName && (
        <p style={{ color: "red" }}>{errors.campaignName}</p>
      )}

      {/* Objective */}
      <select value={objective} onChange={(e) => setObjective(e.target.value)}>
        <option value="">Select Objective</option>
        <option value="Traffic">Traffic</option>
        <option value="Conversions">Conversions</option>
      </select>
      {errors.objective && <p style={{ color: "red" }}>{errors.objective}</p>}

      {/* Ad Text */}
      <textarea
        placeholder="Ad Text (max 100 chars)"
        value={adText}
        onChange={(e) => setAdText(e.target.value)}
      />
      {errors.adText && <p style={{ color: "red" }}>{errors.adText}</p>}

      {/* CTA */}
      <input
        placeholder="CTA (e.g. Shop Now)"
        value={cta}
        onChange={(e) => setCta(e.target.value)}
      />
      {errors.cta && <p style={{ color: "red" }}>{errors.cta}</p>}

      {/* 🎵 Music Options */}
      <h4>Music Selection</h4>

      <select
        value={musicOption}
        onChange={(e) => {
          setMusicOption(e.target.value);
          setMusicId("");
        }}
      >
        <option value="">Select Music Option</option>
        <option value="existing">Existing Music ID</option>
        <option value="custom">Upload / Custom Music</option>
        <option value="none">No Music</option>
      </select>
      {errors.musicOption && (
        <p style={{ color: "red" }}>{errors.musicOption}</p>
      )}

      {(musicOption === "existing" || musicOption === "custom") && (
        <>
          <input
            placeholder="Music ID"
            value={musicId}
            onChange={(e) => setMusicId(e.target.value)}
          />
          {musicOption === "custom" && (
            <button type="button" onClick={generateCustomMusicId}>
              Generate Mock Music ID
            </button>
          )}
          {errors.musicId && <p style={{ color: "red" }}>{errors.musicId}</p>}
        </>
      )}

      {systemError && <p style={{ color: "red" }}>{systemError}</p>}

      <br />
      <button onClick={handleSubmit}>Submit Ad</button>
    </div>
  );
}
