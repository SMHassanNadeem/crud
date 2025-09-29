import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Dialog, DialogActions, DialogTitle, Button } from '@mui/material'
import axios from 'axios';
import { Fragment, useEffect, useState } from 'react';
const SUPABASE_URL = "https://gaqusbyuccwvewdrgmeh.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdhcXVzYnl1Y2N3dmV3ZHJnbWVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1NjkxMTEsImV4cCI6MjA3MzE0NTExMX0.WVgkVSG56QaHHKvciGy_vGmneLcwwfzP3b4qxea-7sg";
const axiosInstance = axios.create({
  baseURL: `${SUPABASE_URL}/rest/v1`,
  headers: {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
  },
});
export default function Page2() {
  const [uniName, setUniName] = useState({})
  function valueFun(param) {
    const { id, value } = param.target
    setUniName((prev) => ({
      ...prev,
      [id]: value
    }))
  }

  const [uniEmail, setUniEmail] = useState({})
  function valueFunEmail(param) {
    const { id, value } = param.target
    setUniEmail((prev) => ({
      ...prev,
      [id]: value
    }))
  }

  const [openDetail, setOpenDetail] = useState(false)
  const [openUpdate, setOpenUpdate] = useState(null)

  const [newUser, setNewUser] = useState({});
  function handleNewUserChange(e) {
    const { name, value } = e.target;
    setNewUser((prev) => ({ ...prev, [name]: value }));
  }
  const addMutation = useMutation({
    mutationFn: async () => {
      const res = await axiosInstance.post(
        "/table",
        { name: newUser.name, email: newUser.email },
        { headers: { Prefer: "return=representation" } }
      );
      return res.data;
    },
    onSuccess: (apiData) => {
      queryClient.setQueryData(["products"], (oldData) => [
        ...(oldData || []),
        apiData[0],
      ]);
      setNewUser({ name: "", email: "" });
    },
  });

  const queryClient = useQueryClient();
  async function fetchData() {
    try {
      const res = await axiosInstance.get("/table?select=*");
      return res.data;
    } catch (error) {
      console.log(error);
    }
  }
  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchData,
    gcTime: 1000 * 60 * 5,
    staleTime: 1000 * 60 * 5,
    refetchInterval: 0
  });

  const [search, setSearch] = useState('');
  const [res, setRes] = useState(data);

  function searchFun() {
    if (!search.trim()) return;
    const output = data.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase())
    );
    setRes(output);
  }
  useEffect(() => {
    searchFun()
  }, [search])


  const deleteMutation = useMutation({
    mutationFn: async (id) => {
     await axiosInstance.delete(`/table?id=eq.${id}`);
      return id;
    },
    onSuccess: (_data, id) => {
      queryClient.setQueryData(["products"], (curElem) => {
        return curElem?.filter((item) => item.id !== id);
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (id) => {
      if (!uniName[id] && !uniEmail[id]) {
        throw new Error("Update skipped: name is empty");
      }
      const res = await axiosInstance.patch(`/table?id=eq.${id}`, { name: uniName[id], email: uniEmail[id] }, { headers: { Prefer: "return=representation" } })
      return res.data;
    },
    onSuccess: (apiData, id) => {
      queryClient.setQueryData(["products"], (oldData) => {
        return oldData.map((curPost) => {
          return curPost.id === id ? { ...curPost, name: apiData[0].name, email: apiData[0].email } : curPost;
        })
      });
      setUniName((prev) => ({ ...prev, [id]: "" }));
      setUniEmail((prev) => ({ ...prev, [id]: "" }));
    }
  });

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error fetching products</h2>;

  return (
    <div>
      <div style={{ display: 'flex', marginLeft: '7%' }}>
        <form style={{ display: 'flex' }} onSubmit={(e) => e.preventDefault()}>
          <i style={{position:'absolute' ,marginTop:'13px', marginLeft:'10px'}} class="fa-solid fa-magnifying-glass"></i>
          <input style={{ width: '425px', paddingLeft:'30px' }} placeholder='Search Users' type="search" value={search} onChange={(e) => { setSearch(e.target.value) }} />
        </form>
        <button onClick={() => { setOpenDetail(true) }}><i class="fa-solid fa-user-plus"></i></button>
      </div>
      <Fragment>
        <Dialog onClose={() => setOpenDetail(false)} open={openDetail}>
          <DialogTitle style={{ padding: '50px', borderRadius: '10px', gap: '10px', display: 'flex', flexDirection: 'column' }}>
            <input style={{ height: '25px', borderRadius: '5px' }} type="text" name="name" value={newUser.name} onChange={handleNewUserChange} />
            <input style={{ height: '25px', borderRadius: '5px' }} type="email" name="email" value={newUser.email} onChange={handleNewUserChange} />
            <button onClick={() => { addMutation.mutate(); setOpenDetail(false) }}>Add User</button>
          </DialogTitle>
        </Dialog>
      </Fragment>
      {(data.length > 0) ?  
      <ul style={{ display: 'flex', flexDirection: 'column' }}>
        {(search.length > 0 ? res : data)?.map((p) => (
          <div key={p.id} style={{ display: 'flex', borderRadius: '10px', backgroundColor: 'gray', border: '1px solid black', padding: '10px' }}>
            <i style={{border:'1px solid white', paddingTop:'10px', marginRight:'10px', marginTop:'5px', borderRadius:'50%', width:'40px', height:'30px'}} class="fa-solid fa-user"></i>
            <div style={{ marginRight: '100px', width: '200px', textAlign: 'justify' }}>
              <li style={{ color: 'black', listStyleType: 'none', width: '100%' }}>{p.name}</li>
              <li style={{ color: 'black', listStyleType: 'none', width: '100%' }}>{p.email}</li>
            </div>
            <Fragment>
              <Dialog onClose={() => setOpenUpdate(null)} open={openUpdate == p.id}>
                <DialogTitle style={{ padding: '50px', borderRadius: '10px', gap: '5px', display: 'flex', flexDirection: 'column' }}>
                  <input style={{ height: '25px', borderRadius: '5px' }} type="text" id={p.id} value={uniName[p.id] || ""} onChange={valueFun} />
                  <input style={{ height: '25px', borderRadius: '5px' }} type="email" id={p.id} value={uniEmail[p.id] || ""} onChange={valueFunEmail} />
                  <button style={{}} onClick={() => { updateMutation.mutate(p.id); setOpenUpdate(null) }}>Update</button>
                </DialogTitle>
              </Dialog>
            </Fragment>
            <button style={{marginRight:'10px'}} onClick={() => setOpenUpdate(p.id)}><i class="fa-solid fa-pen-to-square"></i></button>

            <button style={{}} onClick={() => deleteMutation.mutate(p.id)}><i class="fa-solid fa-trash"></i></button>
          </div>
        ))}
      </ul>
      :
      <h1 style={{marginTop:'30vh'}}>No User Found</h1>
      }
    </div>
  );
}