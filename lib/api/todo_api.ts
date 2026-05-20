import { mockTodos } from "../mock_data";


export const getTodo = async () => {
  console.log("API CALLED");

  await new Promise((resolve) =>
    setTimeout(resolve, 1000)
  );

  return mockTodos;
};