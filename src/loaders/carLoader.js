export async function carLoader({ params }) {
  // Імітація бази даних
  const cars = [
    { id: 1, brand: "bmw", name: "BMW M5", engine: "4.4L V8", hp: 600, speed: "305 км/год" },
    { id: 2, brand: "tesla", name: "Tesla Model S", engine: "Electric", hp: 1020, speed: "322 км/год" },
    { id: 3, brand: "audi", name: "Audi RS6", engine: "4.0L V8", hp: 600, speed: "250 км/год" }
  ];

  const car = cars.find((c) => c.id === Number(params.modelId));

  if (!car) {
    throw new Response("Автомобіль не знайдено", { status: 404 });
  }

  return car;
}