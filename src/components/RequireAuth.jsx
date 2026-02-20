import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import API from "../api";

export default function RequireAuth({ children }) {
  const [loading, setLoading] = useState(true);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        await API.get('/auth/me');
        if (mounted) setAuthed(true);
      } catch (err) {
        if (mounted) setAuthed(false);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, []);

  if (loading) return null;
  if (!authed) return <Navigate to="/login" replace />;
  return children;
}
