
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
