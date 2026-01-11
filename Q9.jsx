export default function PasswordStrength({ password }) {
  let score = 0;
  if (password.length > 6) score++;
  if (/\d/.test(password)) score++;
  if (/\W/.test(password)) score++;

  const label = ["Weak", "Medium", "Strong"][score] || "Weak";

  return <p>{label}</p>;
}
