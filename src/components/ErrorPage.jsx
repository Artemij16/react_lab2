import { useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  return (
    <div>
      <h2>Помилка</h2>
      <p>{error?.status || 404}</p>
      <p>{error?.message || "Сторінку не знайдено"}</p>
    </div>
  );
}
