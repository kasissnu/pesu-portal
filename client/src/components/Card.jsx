export default function Card({ children, className }) {
  return (
    <div className={`rounded-xl p-5 bg-white card-shadow card-hover ${className}`}>
      {children}
    </div>
  );
}
