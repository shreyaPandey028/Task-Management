const Card = ({ children, className = '', onClick }) => {
  return (
    <div
      className={`
        bg-white rounded-xl shadow-md hover:shadow-premium
        transition duration-300 p-6 border border-primary-100 hover:border-primary-300
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;
