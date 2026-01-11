import { useEffect } from "react";

export default function UserData({ userId }) {
  useEffect(() => {
    fetch(`/api/user/${userId}`);
  }, [userId]);

  return null;
}
