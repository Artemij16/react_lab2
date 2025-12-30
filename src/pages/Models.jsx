import { useParams, Link } from "react-router-dom";

export default function Models() {
  const { brandName } = useParams();
  
  const models = brandName === "bmw" ? [{id: 1, name: "M5"}] : 
                 brandName === "tesla" ? [{id: 2, name: "Model S"}] : [];

  return (
    <div>
      <h2>Моделі бренду {brandName.toUpperCase()}</h2>
      {models.length > 0 ? (
        <ul>
          {models.map(m => (
            <li key={m.id}>
              <Link to={`/models/${m.id}`}>Дивитися {m.name}</Link>
            </li>
          ))}
        </ul>
      ) : <p>Моделей не знайдено</p>}
    </div>
  );
}