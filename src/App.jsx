import { RouterProvider } from "react-router";
import { router } from "./routers/routes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// const queryClient = new QueryClient();

export default function App() {
  return (
    <div>
      {/* <QueryClientProvider> */}
      <RouterProvider router={router} />
      {/* </QueryClientProvider> */}
    </div>
  );
}
