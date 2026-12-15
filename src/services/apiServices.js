
import axiosServices from "../api/axiosServices";

// ================= USERS =================

// Register
export const registerAPI = async (reqBody) => {
  return await axiosServices("POST", "/users", reqBody);
};
// UPDATE USER PROFILE
export const updateUserAPI = async (id, reqBody) =>
  axiosServices("PATCH", `/users/${id}`, reqBody);

// Get users (Login validation)
export const getUsersAPI = async () => {
  return await axiosServices("GET", "/users");
};

// ================= SONGS =================

// Get songs of logged-in user
export const getSongsAPI = async (userId) => {
  return await axiosServices("GET", `/songs?userId=${userId}`);
};

// Add song
export const addSongAPI = async (reqBody) => {
  return await axiosServices("POST", "/songs", reqBody);
};

// Update song
export const updateSongAPI = async (id, reqBody) => {
  return await axiosServices("PATCH", `/songs/${id}`, reqBody);
};

// Delete song
export const deleteSongAPI = async (id) => {
  return await axiosServices("DELETE", `/songs/${id}`);
};

// ================= PLAYLISTS =================

// Get playlists of logged-in user
export const getPlaylistsAPI = async (userId) => {
  return await axiosServices("GET", `/playlists?userId=${userId}`);
};

// Create playlist
export const addPlaylistAPI = async (reqBody) => {
  return await axiosServices("POST", "/playlists", reqBody);
};

// Update playlist
export const updatePlaylistAPI = async (id, reqBody) => {
  return await axiosServices("PATCH", `/playlists/${id}`, reqBody);
};

// Delete playlist
export const deletePlaylistAPI = async (id) => {
  return await axiosServices("DELETE", `/playlists/${id}`);
};


// ================= FAVORITES =================

// Get favorites of logged-in user
export const getFavoritesAPI = async (userId) => {
  return await axiosServices("GET", `/favorites?userId=${userId}`);
};

// Add favorite
export const addFavoriteAPI = async (reqBody) => {
  return await axiosServices("POST", "/favorites", reqBody);
};

// Remove favorite
export const deleteFavoriteAPI = async (id) => {
  return await axiosServices("DELETE", `/favorites/${id}`);
};


// ================= CALENDAR ACTIVITIES =================

// Get activities of logged-in user
export const getActivitiesAPI = async (userId) => {
  return await axiosServices("GET", `/activities?userId=${userId}`);
};

// Add activity
export const addActivityAPI = async (reqBody) => {
  return await axiosServices("POST", "/activities", reqBody);
};

// Delete activity
export const deleteActivityAPI = async (id) => {
  return await axiosServices("DELETE", `/activities/${id}`);
};


export const updateActivityAPI = async (id, reqBody) =>
  axiosServices("PATCH", `/activities/${id}`, reqBody)