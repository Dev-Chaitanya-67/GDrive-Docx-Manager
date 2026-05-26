import React, { useContext, useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { RotatingLines } from 'react-loader-spinner';
import { GAuthContext } from '../../authContext/GAuthContext';
import Auth from '../Authentication/Auth'
import FolderItem from './FolderItem'

const GdriveManager = () => {
  const { accessToken, isAuthorized } = useContext(GAuthContext);
  const [foldersTree, setFoldersTree] = useState([]);

  const loadRoot = async () => {
    const rootChildren = await fetchFolderContents('root');
    setFoldersTree([{ id: 'root', name: 'My Drive', type: 'folder', children: rootChildren }]);
  };

  const handleFolderClick = async (folderId, parentNode) => {
    const children = await fetchFolderContents(folderId);

    // Update parentNode.children with fetched children
    parentNode.children = children;

    // Trigger re-render
    setFoldersTree([...foldersTree]);
  };

  const fetchFolderContents = async (folderId) => {
    const query = `'${folderId}' in parents and trashed=false`;
    const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(query)}&fields=files(id,name,mimeType)`;

    try {
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = await res.json();

      // Map into tree nodes
      return data.files.map(file => ({
        id: file.id,
        name: file.name,
        type: file.mimeType === 'application/vnd.google-apps.folder' ? 'folder' : 'file',
        children: [],
      }));
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch files');
      return [];
    }
  };


  useEffect(() => {
    if (isAuthorized && accessToken) loadRoot();
  }, [isAuthorized, accessToken]);

  return (
    <div className="main-uploader-container">
      {isAuthorized ? (
        foldersTree.map((node) => (
          <FolderItem
            key={node.id}
            node={node}
            onFolderClick={(id) => handleFolderClick(id, node)}
          />
        ))
      ) : (
        <Auth />
      )}
    </div>
  );
};


export default GdriveManager