import { useOutletContext } from "react-router-dom";

export default function Specs() {
  const car = useOutletContext();

  return (
    <div>
      <h3>Специфікації {car.name}:</h3>
      <ul>
        <li>Двигун: {car.engine}</li>
        <li>Потужність: {car.hp} к.с.</li>
        <li>Макс. швидкість: {car.speed}</li>
      </ul>
    </div>
  );
}