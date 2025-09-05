// src/components/Dashboard.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { db, storage, auth } from '../firebase';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import {
  FaUpload,
  FaEdit,
  FaTrashAlt,
  FaShareAlt,
  FaUserCircle,
  FaSignOutAlt,
} from 'react-icons/fa';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [newDocFile, setNewDocFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Use useCallback to memoize the function. This ensures it doesn't
  // change on every render unless its dependencies (db and auth) change.
  const fetchDocuments = useCallback(async (userId) => {
    setLoading(true);
    try {
      if (userId) { // Check if userId exists before fetching
        const q = query(collection(db, 'documents'), where('userId', '==', userId));
        const querySnapshot = await getDocs(q);
        const docs = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setDocuments(docs);
      }
      setError('');
    } catch (err) {
      console.error('Error fetching documents: ', err);
      setError('Failed to fetch documents.');
    } finally {
      setLoading(false);
    }
  }, []); // Empty dependency array means this function is created only once.

  // useEffect(() => {
  //   const unsubscribe = auth.onAuthStateChanged((currentUser) => {
  //     if (currentUser) {
  //       setUser(currentUser);
  //       // Call the memoized function here.
  //       fetchDocuments(currentUser.uid);
  //     } else {
  //       setUser(null);
  //       setDocuments([]);
  //     }
  //   });

  //   return () => unsubscribe();
  // }, [fetchDocuments]); // The dependency array now includes fetchDocuments.

  const handleUploadDoc = async (e) => {
    e.preventDefault();
    if (!newDocFile || !user) {
      setError('Please select a file to upload.');
      return;
    }
    setLoading(true);
    try {
      const storageRef = ref(storage, `documents/${user.uid}/${newDocFile.name}`);
      await uploadBytes(storageRef, newDocFile);
      const downloadURL = await getDownloadURL(storageRef);

      await addDoc(collection(db, 'documents'), {
        userId: user.uid,
        name: newDocFile.name,
        url: downloadURL,
        uploadedAt: new Date(),
      });

      setNewDocFile(null);
      // After successful upload, re-fetch the documents to update the list.
      await fetchDocuments(user.uid);
      setError('');
      alert('Document uploaded successfully!');
    } catch (err) {
      console.error('Error uploading document: ', err);
      setError('Failed to upload document.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateDoc = async (id, newName) => {
    if (!user) return;
    setLoading(true);
    try {
      const docRef = doc(db, 'documents', id);
      await updateDoc(docRef, { name: newName });
      await fetchDocuments(user.uid);
      setError('');
      alert('Document updated successfully!');
    } catch (err) {
      console.error('Error updating document: ', err);
      setError('Failed to update document.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteDoc = async (id, docName) => {
    if (!user || !window.confirm('Are you sure you want to delete this document?')) return;
    setLoading(true);
    try {
      const storageRef = ref(storage, `documents/${user.uid}/${docName}`);
      await deleteObject(storageRef);

      const docRef = doc(db, 'documents', id);
      await deleteDoc(docRef);

      await fetchDocuments(user.uid);
      setError('');
      alert('Document deleted successfully!');
    } catch (err) {
      console.error('Error deleting document: ', err);
      setError('Failed to delete document.');
    } finally {
      setLoading(false);
    }
  };

  const handleShareDoc = (docUrl) => {
    navigator.clipboard.writeText(docUrl)
      .then(() => alert('Document link copied to clipboard!'))
      .catch((err) => {
        console.error('Could not copy text: ', err);
        alert('Failed to copy link.');
      });
  };

  const handleSignOut = async () => {
    try {
      await auth.signOut();
    } catch (err) {
      console.error('Error signing out:', err);
      setError('Failed to sign out.');
    }
  };
  
  // The rest of the component's JSX remains the same
  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Please log in to view the dashboard.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Dashboard</h1>
        <div className="flex items-center space-x-4">
          <span className="text-gray-600 hidden md:block">Welcome, {user.phoneNumber}</span>
          <button
            onClick={handleSignOut}
            className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-300"
          >
            <FaSignOutAlt />
            <span className="hidden md:inline">Sign Out</span>
          </button>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <FaUpload /> <span>Upload Document</span>
        </h2>
        <form onSubmit={handleUploadDoc} className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
          <input
            type="file"
            onChange={(e) => setNewDocFile(e.target.files[0])}
            className="w-full text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          <button
            type="submit"
            className="w-full md:w-auto bg-blue-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-600 transition duration-300"
            disabled={loading || !newDocFile}
          >
            {loading ? 'Uploading...' : 'Upload'}
          </button>
        </form>
        {error && <p className="mt-4 text-red-500 text-sm">{error}</p>}
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <FaUserCircle /> <span>My Documents</span>
        </h2>
        
        {loading ? (
          <div className="text-center text-gray-500">Loading documents...</div>
        ) : documents.length === 0 ? (
          <div className="text-center text-gray-500">No documents found. Upload one to get started!</div>
        ) : (
          <ul className="space-y-4">
            {documents.map((doc) => (
              <li key={doc.id} className="flex flex-col md:flex-row justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                <a href={doc.url} target="_blank" rel="noopener noreferrer" className="flex-1 text-blue-600 hover:underline font-medium break-all mb-2 md:mb-0">
                  {doc.name}
                </a>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      const newName = prompt('Enter new document name:', doc.name);
                      if (newName) handleUpdateDoc(doc.id, newName);
                    }}
                    className="p-2 text-blue-500 hover:text-blue-700 transition duration-300"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleShareDoc(doc.url)}
                    className="p-2 text-green-500 hover:text-green-700 transition duration-300"
                  >
                    <FaShareAlt />
                  </button>
                  <button
                    onClick={() => handleDeleteDoc(doc.id, doc.name)}
                    className="p-2 text-red-500 hover:text-red-700 transition duration-300"
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;