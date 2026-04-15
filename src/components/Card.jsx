function Card({ children, className = "" }) {
  return (
    <section className={`glass-panel rounded-3xl p-5 shadow-soft sm:p-6 ${className}`}>
      {children}
    </section>
  );
}

export default Card;
