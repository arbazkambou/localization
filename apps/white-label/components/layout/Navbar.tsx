import CartQuantityButton from "../cart/CartQuantityButton";
import AuthLinks from "./AuthLinks";
import DropdownLinks from "./DropdownLinks";
import NavLinks from "./NavLinks";

export default function Navbar() {
  return (
    <>
      <div className="flex items-center gap-2 xl:hidden">
        <CartQuantityButton />
      </div>

      <div className="hidden items-center gap-3 xl:flex 2xl:gap-4">
        <NavLinks />
        <DropdownLinks />
        <AuthLinks />
        <CartQuantityButton />
      </div>
    </>
  );
}
