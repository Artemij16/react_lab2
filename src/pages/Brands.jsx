import { Link } from "react-router-dom";

export default function Brands() {
  const brands = ["BMW", "Tesla", "Audi"];
  return (
    <div>
      <h2>Оберіть бренд:</h2>
      <ul>
        {brands.map(brand => (
          <li key={brand}>
            <Link to={`/brands/${brand.toLowerCase()}`}>{brand}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}