import { useLoaderData, Outlet, Link } from "react-router-dom";

export default function ModelDetails() {
  const car = useLoaderData();

  return (
    <div>
      <h1>Автомобіль: {car.name}</h1>
      <p>Бренд: {car.brand.toUpperCase()}</p>
      
      <nav style={{ margin: "20px 0" }}>
        <Link to="specs" style={{ padding: "10px", background: "#eee" }}>
          Технічні характеристики
        </Link>
      </nav>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <Outlet context={car} />
      </div>
    </div>
  );
}