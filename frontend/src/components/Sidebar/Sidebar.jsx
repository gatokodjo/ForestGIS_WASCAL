import { FaMap,
FaTree,
FaChartBar,
FaSignOutAlt } from "react-icons/fa";

export default function Sidebar(){

return(

<div
style={{
width:"220px",
background:"#155724",
color:"white",
height:"100vh",
padding:"20px"
}}>

<h4>Dashboard</h4>

<hr/>

<div className="mb-4">

<FaMap/> Public Map

</div>

<div className="mb-4">

<FaTree/> Forests

</div>

<div className="mb-4">

<FaChartBar/> Statistics

</div>

<div
className="mt-5">

<FaSignOutAlt/> Logout

</div>

</div>

)

}