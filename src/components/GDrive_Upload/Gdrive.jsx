import React, { useContext, useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { RotatingLines } from 'react-loader-spinner';
import { GAuthContext } from '../../authContext/GAuthContext'; 
import Auth from '../Authentication/Auth'

const Gdrive = () => {
  const { accessToken, isAuthorized } = useContext(GAuthContext);

  // For folder modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [folders, setFolders] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [selectedFolderName, setSelectedFolderName] = useState('');
  const [file, setFile] = useState('');
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isModalOpen && accessToken) {
      setLoading(true)
      setTimeout(() => {
        fetchFolders('root'); // fetch root folders when modal opens
      }, 1000)
      setLoading(false)

    }
  }, [isModalOpen]);

  async function handleUpload() {
    console.log("Upload function triggered ✅");

    if (!file) {
      toast.error("Please upload File");
      console.log("No file found ❌");
      return;
    }

    if (!selectedFolder) {
      toast.error("Please Select the Folder");
      console.log("No folder selected ❌");
      return;
    }

    console.log("File and folder exist ✅");

    const metadata = {
      name: fileName || file.name,
      parents: [selectedFolder], // must be plural
    };

    const form = new FormData();
    form.append(
      "metadata",
      new Blob([JSON.stringify(metadata)], { type: "application/json" })
    );
    form.append("file", file);

    console.log("FormData prepared ✅", metadata);

    try {
      setLoading(true);

      const res = await fetch(
        "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          body: form,
        }
      );

      console.log("Response received, status:", res.status);

      const data = await res.json();
      console.log("Response JSON:", data);

      if (data.id) {
        toast.success("File uploaded successfully!");
      } else {
        toast.error("Upload failed");
      }
    } catch (err) {
      console.error("Error caught:", err);
      toast.error("Error uploading file");
    }

    setLoading(false);
  }


  const handleFolderClick = (folder) => {
    fetchFolders(folder.id);            // fetch its children
    setSelectedFolder(folder.id);       // optionally pre-select
    setSelectedFolderName(folder.name); // update display name
  }

  async function fetchFolders(parentId) {
    const query = `'${parentId}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`;
    const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(query)}&fields=files(id,name)`;

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    const data = await res.json();
    setFolders(data.files || []);
  }


  return (
    <>
      <div className="main-uploader-container">
        {/* ✅ Show Auth Buttons at top always */}
        {isAuthorized ? (
          <>
            <div className="main-doc-uploader-title">Chaitron's Document Uploader X</div>

            {/* File input */}
            <div className="file-upload sections-div">
              <label htmlFor="file-input">Choose File*</label>
              <input type="file" id="file-input" onChange={(e) => setFile(e.target.files[0])} />
            </div>

            {/* File name input */}
            <div className="file-name sections-div">
              <label htmlFor="file-name-actual">Rename File</label>
              <input
                type="text"
                id="file-name-actual"
                placeholder="Enter file name"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
              />
            </div>

            <div className="drive-folder sections-div">
              <label htmlFor="folder-selector">Select Google Drive Folder*</label>
              <div className="folder-selector">
                <button className='select-folder-btn' >
                  {
                    selectedFolderName ?
                      <>
                        <div className="folder-name-here">{selectedFolderName}</div>
                        <div className="folder-selected-img">
                          {/* <img className='check-mark-img' src="/icons/check.png" alt="" /> */}
                          <img className='cancel-img' src="/icons/delete-button.png" alt="" onClick={() => { setSelectedFolder(null); setSelectedFolderName(null); setIsModalOpen(false); }} />
                        </div>
                      </>
                      :
                      <div className="folder-name-here">Select Folder</div>

                  }
                  <img width={"20rem"} height={"20rem"} src="/icons/folder.png" alt="" onClick={() => setIsModalOpen(true)} />
                </button>

                {isModalOpen && (
                  <div className="modal-overlay">
                    <div className="modal">
                      <ul>
                        {folders.map(folder => (
                          <li key={folder.id}>
                            <button onClick={() => handleFolderClick(folder)}>
                              <img className='folder-selection-img' src="/icons/open-file.png" alt="" />
                              {folder.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

              </div>

            </div>


            {loading && (
              <div className="loading-overlay">
                <RotatingLines strokeColor="purple" strokeWidth="5" width="40" visible={true} />
              </div>
            )}

            <div className="upload-btn-section sections-div">
              <button onClick={handleUpload} id="upload-btn">Upload Document</button>
            </div>
          </>
        ) : (
          <Auth/>
        )}
      </div>

      <ToastContainer
        position="top-right"
        autoClose={4000}
        pauseOnHover
      />
    </>
  );
};

export default Gdrive;