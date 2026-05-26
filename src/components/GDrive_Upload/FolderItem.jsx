import { useState } from "react";

const FolderItem = ({ node, onFolderClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleFolder = () => {
    if (node.type === 'folder') {
      setIsOpen(!isOpen);
      if (!node.children) {
        onFolderClick(node.id); // Fetch children dynamically
      }
    }
  };

  return (
    <div className="folder-item">
      <div className="folder-header" onClick={toggleFolder}>
        {node.type === 'folder' ? (isOpen ? '📂' : '📁') : '📄'} {node.name}
      </div>

      {isOpen && node.children && (
        <div className="folder-children" style={{ paddingLeft: '20px' }}>
          {node.children.map((child) => (
            <FolderItem key={child.id} node={child} onFolderClick={onFolderClick} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FolderItem