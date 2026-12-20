
import { Route,Routes } from 'react-router-dom'
import Topbar from './Topbar'
import  TopbarFaculty from './TopbarFaculty'
import TopbarAdmin from './TopbarAdmin'
import TopbarStudent from './TopbarStudent'

export default function TopbarRoute() {
  return (
    <div>
        <Routes>
          
          <Route path='/admin/*' element={<TopbarAdmin/>}></Route>
          <Route path='/faculty/*' element={<TopbarFaculty/>}></Route>
          <Route path='/student/*' element={<TopbarStudent/>}></Route>
          <Route path='/' element={<Topbar></Topbar>}></Route>
          <Route path='/*' element={<Topbar></Topbar>}></Route>
        </Routes>
    </div>
  )
}
