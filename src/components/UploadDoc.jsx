import { useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";

const UploadDoc = ({ onUpload }) => {
  const [file, setFile] = useState(null);
  const [docName, setDocName] = useState('');
  

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = () => {
    if (file && docName) {
      onUpload(docName, file.type);
      setFile(null);
      setDocName('');
    }
  };

  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    const selectedFile = e.dataTransfer.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  return (
    <div className="p-6 md:p-10 bg-white rounded-xl shadow-lg flex flex-col items-center">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Upload a New Document
      </h3>
      <input
        type="text"
        placeholder="Enter document name (e.g., Passport)"
        value={docName}
        onChange={(e) => setDocName(e.target.value)}
        className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
      />
      <div
        className="relative w-full p-12 text-center border-2 border-dashed border-gray-400 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleFileChange}
        />
        {file ? (
          <div className="flex flex-col items-center">
            <FileIcon className="text-blue-500 w-12 h-12 mb-2" />
            <p className="text-gray-700 font-medium break-all">{file.name}</p>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <FaCloudUploadAlt className="text-gray-500 w-12 h-12 mb-2" />
            <p className="text-gray-500 font-medium text-lg">
              <span className="font-bold text-blue-600">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-400 mt-1">
              (e.g., PDF, JPG, PNG)
            </p>
          </div>
        )}
      </div>
      <button
        onClick={handleUpload}
        disabled={!file || !docName}
        className="mt-6 w-full py-3 px-6 bg-blue-600 text-white font-bold rounded-lg shadow-md transition-all duration-300 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        Save Document
      </button>
    </div>
  );
};
export default UploadDoc;