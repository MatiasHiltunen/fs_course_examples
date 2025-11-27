import { NavLink, Outlet } from "react-router-dom";

export default function Root() {
  return (

      <div className="container">
      <nav className="nav row">

        
        
        <NavLink className={"column column-15"} to={"/locations"}>Toimipaikat</NavLink>
        <NavLink className={"column column-15"} >Raportit</NavLink>
        <NavLink className={"column column-15"} >Käyttäjät</NavLink>

      </nav>
        <Outlet></Outlet>
      </div>
  
  );
}
