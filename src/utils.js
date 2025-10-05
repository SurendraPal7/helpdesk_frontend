import { v4 as uuidv4 } from 'uuid';
import { jwtDecode } from 'jwt-decode'; // ✅ Correct import

// Generate a unique idempotency key
export const idempotencyKey = () => uuidv4();

// Format ISO date to readable format
export const formatDate = (iso) => {
  if (!iso) return '';
  return new Date(iso).toLocaleString();
};

// Decode role from JWT token stored in localStorage
export const getRoleFromToken = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;
  try {
    const payload = jwtDecode(token); // ✅ updated usage
    return payload.role || null;
  } catch (err) {
    console.error('Invalid token:', err);
    return null;
  }
};
