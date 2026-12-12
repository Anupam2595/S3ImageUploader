import { useState } from "react";

import axios from "axios";

export default function ImageUploader() {

    const [files, setFiles] = useState([]);

    const [selectedFile, setSelectedFile] = useState(null);

    const[message, setMessage] = useState(false);
    
    const[uploading, setUploading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    console.log(file);

    if(file.type==='image/jpeg' || file.type=='image/png' || file.type=='image/jpg'){
    setSelectedFile(file);
  }else{
    alert("Please select a valid image file (JPEG, PNG, JPG)");
    setSelectedFile(null);
  }
};

  const formSubmit = (event) => {
event.preventDefault();
const data = new FormData();
data.append("file", selectedFile);

if(selectedFile){
axios.post("http://localhost:2020/img/upload",data).then((res)=>{
  console.log(res.data);
}).catch((err)=>{
  console.log(err);
}).finally(()=>{
  console.log("Upload process completed");
})
  }else{
    alert("Please select a valid image file (JPEG, PNG, JPG)");
  }
  };


  return (
    <div className="main flex justify-center">
      <div className="rounded card w-1/3 border shadow m-4 p-4 bg-gray-100">
        <h1 className="text-2xl font-bold">Image Uploader</h1>
        <div className="form_container mt-3">

            <form action="/upload" onSubmit={formSubmit}>
            <div className="field_container flex flex-col gap-y-2">
            <label htmlFor="file">Select Image</label>
              <input className="border border-gray-300 rounded py-2 px-3" onChange={handleFileChange} type="file" id="file" />
              </div>
              
              <div className="feild_container text-center mt-3">
              <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded">Upload</button>
              <button type="reset" className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-3 rounded">clear</button>
              </div>
            </form>
        </div>
      </div>
    </div>
  )
}
