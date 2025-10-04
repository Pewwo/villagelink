import { NavbarSecu_Respo } from '../partials/NavbarSecu_Respo';
import SidebarSecu_Respo from '../partials/SidebarSecu_Respo';
import { Outlet } from 'react-router-dom';

const Secu_RespoLayout = () => {
  return (
    <div >
      <NavbarSecu_Respo className="fixed"/>
      <div className="flex">
        <SidebarSecu_Respo />
        <main className="flex-1/2 p-4 ml-auto mr-auto max-w-7xl pt-16">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Secu_RespoLayout;
