import React, { useState } from 'react';
import { FaEdit, FaFileAlt, FaCheckCircle } from 'react-icons/fa';

const UpdateDoc = ({ documentType, currentFileName, onFileUpdate }) => {
  const [newFile, setNewFile] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setNewFile(selectedFile);
      if (onFileUpdate) {
        onFileUpdate(selectedFile);
      }
    }
    setIsUpdating(false);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 border-2 rounded-lg border-gray-300 bg-gray-50">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">
        Your {documentType}
      </h3>
      {currentFileName && !newFile ? (
        <div className="flex items-center justify-between w-full p-4 border-2 border-green-500 bg-green-100 rounded-md mb-4">
          <div className="flex items-center">
            <FaCheckCircle className="text-green-600 text-2xl mr-3" />
            <span className="text-gray-800 font-medium">{currentFileName}</span>
          </div>
          <button
            onClick={() => setIsUpdating(true)}
            className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <FaEdit className="mr-1" />
            Update
          </button>
        </div>
      ) : null}

      {/* Show update section if the user clicks "Update" or if a new file is selected */}
      {isUpdating || newFile ? (
        <div className="relative w-full p-10 text-center border-2 border-dashed border-gray-400 rounded-md cursor-pointer hover:border-blue-500 transition-colors">
          <input
            type="file"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={handleFileChange}
          />
          <div className="flex flex-col items-center">
            <FaUpload className="text-gray-500 text-4xl mb-2" />
            <p className="text-gray-500 text-sm">
              <span className="font-medium text-blue-600">Click to upload</span> to update
            </p>
            {newFile && (
              <p className="text-xs text-gray-700 mt-2 font-medium break-all">
                Selected: {newFile.name}
              </p>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default UpdateDoc;