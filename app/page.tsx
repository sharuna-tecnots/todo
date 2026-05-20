// "use client";

// import {
//   DM_Sans,
//   DM_Serif_Display,
// } from "next/font/google";
// import { Button } from "@/components/ui/button";
// import { useQuery } from "@tanstack/react-query";
// import { getTodo } from "@/lib/api/todo_api";

// const dmSans = DM_Sans({
//   subsets: ["latin"],
//   variable: "--font-dm-sans",
// });

// const dmSerif = DM_Serif_Display({
//   subsets: ["latin"],
//   weight: "400",
//   variable: "--font-dm-serif",
// });

// function Page() {

// const {
//   data,
//   isLoading,
//   error,
// } = useQuery({
//   queryKey: ["todos"],
//   queryFn: getTodo,
// });



//  if (isLoading) {
//   return <h1>Loading...</h1>;
// }

// if (error) {
//   console.log(error);

//   return <h1>Error</h1>;
// }

// return (
//   <pre>
//     {JSON.stringify(data, null, 2)}
//   </pre>
// );

//   // return (
//   //   <div
//   //     className={`${dmSans.className} min-h-screen bg-[#f8f6ff] px-4 py-10`}
//   //   >
//   //     <div className="mx-auto max-w-5xl">
//   //       {/* HEADER */}
//   //       <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
//   //         <div>
//   //           <h1
//   //             className={`${dmSerif.className} text-5xl text-[#1e1333]`}
//   //           >
//   //             Todo Space
//   //           </h1>

//   //           <p className="mt-2 text-sm text-[#9985b8]">
//   //             Organize your work with a clean and focused
//   //             workflow.
//   //           </p>
//   //         </div>


//   //         <div className="flex gap-4">
//   //           <div className="rounded-3xl border border-[#ebe5fa] bg-white px-6 py-4 shadow-sm">
//   //             <p className="text-xs text-[#9985b8]">
//   //               Total Tasks
//   //             </p>

//   //             <h3 className="mt-1 text-2xl font-semibold text-[#2d1f4e]">

//   //             </h3>
//   //           </div>

//   //           <div className="rounded-3xl border border-[#ebe5fa] bg-white px-6 py-4 shadow-sm">
//   //             <p className="text-xs text-[#9985b8]">
//   //               Completed
//   //             </p>

//   //             <h3 className="mt-1 text-2xl font-semibold text-[#2d1f4e]">

//   //             </h3>
//   //           </div>
//   //         </div>
//   //       </div>

//   //       <div className="grid gap-6 lg:grid-cols-[380px_1fr]">


//   //         {
//   //           data?.map((todo: any) => (
//   //             <div key={todo.id}>
//   //               <h2>{todo.title}</h2>
//   //               <p>{todo.description}</p>
//   //             </div>
//   //           ))
//   //         }
//   //         <div className="rounded-[32px] border border-[#e8e2f5] bg-white p-7 shadow-[0_20px_80px_rgba(124,92,191,0.08)]">
//   //           <div className="mb-8 flex items-center justify-between">
//   //             <div>
//   //               <h2
//   //                 className={`${dmSerif.className} text-3xl text-[#1e1333]`}
//   //               >
//   //                 Your Tasks
//   //               </h2>

//   //               <p className="mt-2 text-sm text-[#9985b8]">
//   //                 Minimal task tracking experience.
//   //               </p>
//   //             </div>
//   //           </div>

//   //           <div className="space-y-4">


//   //             {data?.map((todo: any) => (
//   //               <div
//   //                 key={todo.id}
//   //                 className="rounded-2xl border p-4"
//   //               >
//   //                 <h2 className="font-semibold">
//   //                   {todo.title}
//   //                 </h2>

//   //                 <p className="text-sm text-gray-500">
//   //                   {todo.description}
//   //                 </p>
//   //               </div>
//   //             ))}


//   //             {/* ) : (
//   //               <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-dashed border-[#ddd4f2]">
//   //                 <p className="text-sm text-[#a696c7]">
//   //                   No tasks added yet.
//   //                 </p>
//   //               </div>
//   //             ) */}
//   //           </div>
//   //         </div>
//   //       </div>
//   //     </div>
//   //   </div>
//   // );
// }

// export default Page;

"use client";

import { useQuery } from "@tanstack/react-query";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/todos"
  );

  if (!res.ok) {
    throw new Error("Failed to fetch todos");
  }
  

  return res.json();
}

function Page() {
  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });


  if (isPending) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div>
      {isFetching && <span>Refreshing...</span>}

      <ul>
        {data.map((t) => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>

      <button onClick={() => refetch()}>
        Refetch
      </button>
    </div>
  );
}

export default Page;