import { useReducer } from "react"
const init = {
  show: true,
  change: true
}
function reducer(state, action) {
  switch (action.type) {
    case "SHOW":
      return {
        ...state,
        show: true,
      }
    case "HIDE":
      return {
        ...state,
        show: false
      }
    case "CHANGE":
      return {
        ...state,
        change: !state.change
      }
    default:
      return state
  }
}
export default function Page1() {
  const [state, dispatch] = useReducer(reducer, init)
  return (
    <>
      <h1 style={{ display: state.show ? 'block' : 'none', color: state.change ? 'red' : 'white' }}>Hello</h1>
      <button onClick={() => dispatch({ type: "SHOW" })}>Show</button>
      <button onClick={() => dispatch({ type: "HIDE" })}>Hide</button>
      <button onClick={() => dispatch({ type: "CHANGE" })}>Change</button>
    </>
  )
}

// import { useQuery } from "@tanstack/react-query";
// import { useParams } from "react-router-dom";
// // import { supabase } from "./supabase-client";
// import axios from "axios";

// function Page1() {
//   const { id } = useParams();
//   async function fetchData() {
//     try {
//       // const { data } = await supabase.from("table").select("*").eq("id", id).single();
//       // return data;
//       const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
//       return res.data;
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   const { data, isLoading, error } = useQuery({
//     queryKey: ["product", id],
//     queryFn: fetchData,
//     gcTime: 5000,
//   });

//   if (isLoading) return <h2>Loading...</h2>;
//   if (error) return <h2>Error fetching product</h2>;

//   return (
//     <div>
//       <h1>Product Details</h1>
//       {data ? (
//         <div>
//           <h2>{data.title}</h2>
//           <img src={data.image} alt={data.title} width={200} />
//           <p>{data.description}</p>
//           {/* <h2>{data.name}</h2>
//           <p>Age: {data.age}</p> */}
//         </div>
//       ) : (
//         <p>No product found</p>
//       )}
//     </div>
//   );
// }

// export default Page1;



// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import axios from 'axios';
// import { useState } from 'react';
// // import { Link } from 'react-router-dom';

// // import { supabase } from './supabase-client';

// // import { useForm } from 'react-hook-form';
// const SUPABASE_URL = "https://gaqusbyuccwvewdrgmeh.supabase.co";
// const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdhcXVzYnl1Y2N3dmV3ZHJnbWVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1NjkxMTEsImV4cCI6MjA3MzE0NTExMX0.WVgkVSG56QaHHKvciGy_vGmneLcwwfzP3b4qxea-7sg";
// const axiosInstance = axios.create({
//   baseURL: `${SUPABASE_URL}/rest/v1`,
//   headers: {
//     apikey: SUPABASE_KEY,
//     Authorization: `Bearer ${SUPABASE_KEY}`,
//     "Content-Type": "application/json",
//   },
// });
// export default function Page2() {
//   const [uniName, setUniName] = useState('')

//   const queryClient = useQueryClient();
//   async function fetchData() {
//     try {
//       // const res = await axios.get(`https://fakestoreapi.com/products`);
//       // return res.data;

//       // const { data } = await supabase.from("table").select("*");
//       // return data;
//       const res = await axiosInstance.get("/table?select=*");
//       return res.data;
//     } catch (error) {
//       console.log(error);
//     }
//   }
//   const { data, isLoading, error } = useQuery({
//     queryKey: ["products"],
//     queryFn: fetchData,
//     gcTime: 1000 * 60 * 5,
//     staleTime: 1000 * 60 * 5,
//     refetchInterval: 0
//   });
//   const deleteMutation = useMutation({
//     mutationFn: async (id) => {
//       // return axios.delete(`https://fakestoreapi.com/products/${id}`);

//       // const { error } = await supabase.from("table").delete().eq("id", id);
//       // if(error) throw error;
//       // return id;
//       await axiosInstance.delete(`/table?id=eq.${id}`);
//       return id;
//     },
//     onSuccess: (_data, id) => {
//       queryClient.setQueryData(["products"], (curElem) => {
//         return curElem?.filter((item) => item.id !== id);
//       });
//     },
//   });

//   const updateMutation = useMutation({
//     mutationFn: async (id) => {
//       // return axios.patch(`https://fakestoreapi.com/products/${id}`, {title: " have updated" })
//       const res = await axiosInstance.patch(`/table?id=eq.${id}`, { name: uniName }, { headers: { Prefer: "return=representation" } })
//       return res.data;
//     },
//     onSuccess: (apiData, id) => {
//       queryClient.setQueryData(["products"], (oldData) => {
//         return oldData.map((curPost) => {
//           // return curPost.id === id ? {...curPost, title: curPost.title + apiData.data.title} : curPost;
//           return curPost.id === id ? { ...curPost, name: apiData[0].name } : curPost;
//         })
//       });
//     }
//   });

//   // const [page, setPage] = useState(1);
//   // const pageSize = 5;
//   if (isLoading) return <h2>Loading...</h2>;
//   if (error) return <h2>Error fetching products</h2>;

//   // const start = (page - 1) * pageSize;
//   // const end = start + pageSize;
//   // const products = data?.slice(start, end);

//   return (
//     <>
//       <ul style={{ display: 'flex' }}>
//         {data?.map((p) => (
//           // {products?.map((p)=>(
//           <div key={p.id} style={{ backgroundColor: 'gray', border: '1px solid black', padding: '10px', width: '200px' }}>
//             {/* <Link to={`/fetch/${p.id}`} style={{ height: '200px'}}> */}
//             {/* <img src={p.image} width={200} height={200} /> */}
//             {/* <li style={{ color: 'black', listStyleType: 'none', width: '100%' }}>{p.title}</li> */}
//             <li style={{ color: 'black', listStyleType: 'none', width: '100%' }}>{p.name}</li>
//             <li style={{ color: 'black', listStyleType: 'none', width: '100%' }}>{p.age}</li>
//             <div style={{display:'flex'}}>
//               <input type="text" value={uniName} onChange={(e) => { setUniName(e.target.value) }} />
//               <div style={{cursor:'pointer', padding:'10px', border:'1px solid black'}} onClick={() => setUniName('')}>X</div>
//             </div>
//             {/* </Link> */}
//             <button onClick={()=> dispatch({""})} onClick={()=> dispatch({type:""})} style={{}} onClick={() => deleteMutation.mutate(p.id)}>Delete</button>


//             <button onClick={()=> dispatch({""})} onClick={()=> dispatch({type:""})} style={{}} onClick={() => updateMutation.mutate(p.id)}>Update</button>


//           </div>
//         ))}
//       </ul>
//       {/* <button onClick={()=> dispatch({""})} onClick={()=> dispatch({type:""})} onClick={() => setPage(page - 1)} disabled={page === 1}>Prev</button>

//  */}
//       {/* <button onClick={()=> dispatch({""})} onClick={()=> dispatch({type:""})} onClick={() => setPage(page + 1)} disabled={end >= data.length}>Next</button>

//  */}
//     </>
//   );
// }
