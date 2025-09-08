import { useEffect, useState } from 'react';
import {
  FaHome,
  FaUser,
  FaClipboardList,
  FaPenNib,
  FaComments,
  FaDownload,
  FaUserCircle
} from 'react-icons/fa';
// import clsx from 'clsx';
import { getToken } from '../../utils/tokenStorage';

interface SidebarProps {
  isMobile: boolean;
}

const Sidebar = ({ isMobile }: SidebarProps) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const token = getToken();
    setVisible(!!token && !isMobile);
  }, [isMobile]);

  if (!visible) return null;

  return (
    <aside className="fixed top-0 left-0 h-full w-16 bg-gray-800 flex flex-col items-center py-4 gap-4">
      <FaHome className="text-white text-2xl" />
      <FaUser className="text-white text-2xl" />
      <FaClipboardList className="text-white text-2xl" />
      <FaPenNib className="text-white text-2xl" />
      <FaComments className="text-white text-2xl" />
      <FaDownload className="text-white text-2xl" />
      <FaUserCircle className="text-white text-2xl mt-auto" />
    </aside>
  );
};

export default Sidebar;