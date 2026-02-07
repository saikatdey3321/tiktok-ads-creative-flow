import { mockOAuthLogin } from "../api/mockTikTokApi";

export default function OAuthConnect({ onSuccess }) {
  const handleConnect = async () => {
    try {
      const response = await mockOAuthLogin();

      
      localStorage.setItem("tiktok_token", response.access_token);

      
      onSuccess(response.access_token);
    } catch (error) {
      alert("Failed to connect TikTok Ads account. Please try again.");
    }
  };

  return (
    <div>
      <button onClick={handleConnect}>
        Connect TikTok Ads Account
      </button>
    </div>
  );
}
