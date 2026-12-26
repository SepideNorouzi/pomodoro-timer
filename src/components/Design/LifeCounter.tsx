import { Heart } from "lucide-react";

const LifeCounter = () => {
  return (
    <div className="life-counter">
      {[1, 2, 3].map((heartId) => (
        <div
          key={heartId}
          className="life-counter__heart"
        >
          <Heart size={28} fill="#ff7ba4" stroke="#1c2259" strokeWidth={3} />
        </div>
      ))}
    </div>
  );
};

export default LifeCounter;
