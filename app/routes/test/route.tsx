import type { LoaderFunctionArgs } from "react-router";
import "../../app.css"
export const loader = async ({ request }: LoaderFunctionArgs) => {
  return null;
};

export default function App() {
  return (
    <div className="bg-red-200 text-white">
         <h1 className="text-3xl font-bold underline">
      test!
    </h1>
    </div>
  );
}
