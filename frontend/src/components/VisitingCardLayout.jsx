
// const DashboardLayout = ({ activeMenu, children }) => {
//   const { user } = useContext(UserContext);

//   return (
//     <div>
//       <Navbar activeMenu={activeMenu} />
//       {user && <div className='container mx-auto pt-4 pb-4'>{children}</div>}
//     </div>
//   );
// };

// export default DashboardLayout


import React, { useContext } from 'react'
import { UserContext } from '../context/UserContext'

const VisitingCardLayout = ({activeMenu,children}) => {
    const {user} = useContext(UserContext);
  return (
    <div>
      <Navbar activeMenu={activeMenu} />
       {user && <div className='container mx-auto pt-4 pb-4'>{children}</div>}
    </div>
  )
}

export default VisitingCardLayout
