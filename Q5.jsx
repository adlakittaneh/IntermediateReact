export default function AppButton({ variant, disabled, children }) {
  const className =
    variant === "primary" ? "btn-primary" : "btn-outline";

  return (
    <button className={className} disabled={disabled}>
      {children}
    </button>
  );
}
