import { useState,useEffect,useRef } from "react";

import axios from "axios";

export default function ImageUploader() {

    const [files, setFiles] = useState([]);

    const [selectedFile, setSelectedFile] = useState(null);

    const[message, setMessage] = useState(false);
    
    const[uploading, setUploading] = useState(false);

    const [uploadedSrc, setUploadedSrc] = useState(null);


    const ref = useRef(null);

    useEffect(() => {getFiles()},[]);

    const getFiles = () => {
        axios.get("http://localhost:2020/img/listImages").then((res)=>{
            console.log(res.data);
            setFiles(res.data);
        }).catch((err)=>{
            console.error(err);
        });
    };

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

setUploading(true);

if(selectedFile){
axios.post("http://localhost:2020/img/upload",data).then((res)=>{
  console.log(res.data);

  setUploadedSrc(res.data);
  setMessage(true);
  getFiles();

}).catch((err)=>{
  console.log(err);
}).finally(()=>{
  console.log("Upload process completed");
  setUploading(false);
})
  }else{
    alert("Please select a valid image file (JPEG, PNG, JPG)");
  }
  };


  const resetHandler = (event) => {
    ref.current.value = null;
    setSelectedFile(null);
    setMessage(false);
    setUploadedSrc(null);
  }

  return (
    <div className="main flex-col items-center justify-center">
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
              <button type="reset"
              ref={ref}
              onClick={resetHandler}
               className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-3 rounded">clear</button>
              </div>
            </form>
        </div>


{

    /* uploading text and loader */
uploading && ( 
    <div className="uploading text-center mt-3">
        <h1>Uploading...</h1>
    </div>
)
}


{ /* success image upload message */
message && (
   <div className="rounded-md bg-green-100 px-4 py-3 text-sm font-medium text-green-700">
  Image uploaded successfully!
</div>
)
}

{ /* uploaded image view */
        <div className="uploaded_view">
            <img className="w-full object-contain mt-5 rounded" src={uploadedSrc} alt="" />
        </div>

       }

      </div>



{/* {uploaded image section} */}



    <div className="mt-5 px-4 justify-center flex-wrap gap-3">{
files.map((img) => (
    <img key={img} className="w-1/4h-{200px} m-2 shadow rounded" src={img} alt="" />
))
    }</div>


    </div>
  )
}
