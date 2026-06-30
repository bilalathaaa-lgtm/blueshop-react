import { useState } from "react";
import Swal from "sweetalert2";
import { addProduct } from "../services/productService";
import { uploadImages } from "../services/uploadService";

function AddProduct() {
  const [nama,setNama]=useState("");
  const [harga,setHarga]=useState("");
  const [kategori,setKategori]=useState("");
  const [berat,setBerat]=useState("");
  const [stok,setStok]=useState("");
  const [gambar,setGambar]=useState([]);
  const [preview,setPreview]=useState([]);
  const [loading,setLoading]=useState(false);

  const handleImageChange=(e)=>{
    const files=Array.from(e.target.files);
    setGambar(files);
    setPreview(files.map(f=>URL.createObjectURL(f)));
  };

  const handleSubmit=async(e)=>{
    e.preventDefault();
    if(!nama||!harga||!kategori||!berat||!stok||gambar.length===0){
      return Swal.fire({icon:"warning",title:"Data belum lengkap"});
    }
    try{
      setLoading(true);
      const galeri=await uploadImages(gambar);
      await addProduct({
        nama,
        harga:Number(harga),
        kategori,
        berat:Number(berat),
        stok:Number(stok),
        gambar:galeri[0],
        galeri,
      });
      Swal.fire({icon:"success",title:"Produk berhasil ditambahkan"});
      setNama("");setHarga("");setKategori("");setBerat("");setStok("");
      setGambar([]);setPreview([]);
      const el=document.getElementById("gambar");
      if(el) el.value="";
    }catch(err){
      console.error(err);
      Swal.fire({icon:"error",title:"Upload gagal"});
    }finally{
      setLoading(false);
    }
  };

  return (
    <div style={{maxWidth:"700px",margin:"40px auto",padding:"30px",background:"#fff",borderRadius:"12px",boxShadow:"0 3px 10px rgba(0,0,0,.1)"}}>
      <h1>Tambah Produk</h1>
      <form onSubmit={handleSubmit}>
        <input style={input} placeholder="Nama Produk" value={nama} onChange={e=>setNama(e.target.value)} />
        <input style={input} type="number" placeholder="Harga" value={harga} onChange={e=>setHarga(e.target.value)} />
        <input style={input} placeholder="Kategori" value={kategori} onChange={e=>setKategori(e.target.value)} />
        <input style={input} type="number" placeholder="Berat (gram)" value={berat} onChange={e=>setBerat(e.target.value)} />
        <input style={input} type="number" placeholder="Stok" value={stok} onChange={e=>setStok(e.target.value)} />
        <input id="gambar" type="file" multiple accept="image/*" style={input} onChange={handleImageChange}/>
        {preview.length>0&&<div style={{display:"flex",gap:"10px",flexWrap:"wrap",marginBottom:"20px"}}>
          {preview.map((img,i)=><div key={i}><img src={img} alt="" style={{width:110,height:110,objectFit:"cover",borderRadius:8}}/>{i===0&&<p style={{fontSize:12,textAlign:"center"}}>Cover</p>}</div>)}
        </div>}
        <button style={button} disabled={loading}>{loading?"Mengupload...":"Simpan Produk"}</button>
      </form>
    </div>
  );
}
const input={width:"100%",padding:"12px",marginBottom:"15px",border:"1px solid #ccc",borderRadius:"8px",boxSizing:"border-box"};
const button={width:"100%",padding:"14px",background:"#1565C0",color:"#fff",border:"none",borderRadius:"8px",cursor:"pointer",fontSize:"16px"};
export default AddProduct;
