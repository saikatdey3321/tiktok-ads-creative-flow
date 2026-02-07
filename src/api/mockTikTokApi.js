
// export const mockOAuthLogin = () => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
      
//       const success = true;

//       if (success) {
//         resolve({
//           access_token: "mock_tiktok_access_token_123",
//           expires_in: 3600,
//         });
//       } else {
//         reject("Invalid client ID or secret");
//       }
//     }, 1000);
//   });
// };


export const mockOAuthLogin = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({
        access_token: "mock_tiktok_access_token_123",
        expires_in: 3600,
      });
    }, 1000);
  });
};


export const validateMusicId = (musicId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (musicId && musicId.startsWith("valid")) {
        resolve(true);
      } else {
        reject("Music ID is invalid or rejected by TikTok");
      }
    }, 800);
  });
};



export const submitAd = (token, adData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!token) {
        reject("OAuth token expired or missing");
      } else if (adData.forceGeoError) {
        reject("This API is not available in your region (403)");
      } else {
        resolve({ success: true });
      }
    }, 1000);
  });
};
