// The owner's login token (from POST /auth/login), saved with the user in
// localStorage. domiva.in needs it to let an owner edit or delete their own
// property: PUT/DELETE /api/ovika/properties/:id.
export const getOwnerToken = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null")?.token || null;
  } catch {
    return null;
  }
};

export const ownerAuthHeaders = () => {
  const token = getOwnerToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Owners who logged in before the token existed have none: tell them to log in again.
export const ownerAuthMessage = (status, serverMsg) =>
  status === 401
    ? "Your login has expired. Please log out and log in again, then save the property."
    : serverMsg;
