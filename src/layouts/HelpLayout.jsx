import { Link, NavLink, Outlet } from "react-router";

export default function HelpLayout() {
  return (
    <div id="help-layout">
      <h1>Help</h1>

      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique quasi
        iusto nemo earum, aut laboriosam harum porro soluta facere vitae.
      </p>
     <nav>
      <NavLink to="contact">Contact</NavLink>
      <NavLink to="faq">FAQ</NavLink>
     </nav>
     <Outlet/>
    </div>
  );
}
