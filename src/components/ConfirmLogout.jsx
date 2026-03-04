import { useDispatch } from "react-redux";
import { logoutUser } from "../redux/features/authSlice";
import { useOutsideClick } from "../hooks/useOutsideClick";

import Button from "./Button";

function ConfirmLogout({ setShowConfirmDelete }) {
  const dispatch = useDispatch();
  const modalRef = useOutsideClick(() => setShowConfirmDelete(false));

  const handleLogout = () => {
    dispatch(logoutUser());
    setShowConfirmDelete(false);
  };

  return (
    <div className="fixed left-0 top-0 z-[200] flex h-screen w-screen items-center justify-center bg-black/80 backdrop-blur-md">
      <div
        ref={modalRef}
        className="luxury-card w-[450px] bg-primary/95 p-12 text-center !rounded-[2.5rem] border-accent/40 shadow-gold-lg"
      >
        <h3 className="mb-8 text-2xl font-serif font-black uppercase tracking-luxury luxury-text-shine">
          Logout?
        </h3>
        <p className="mb-10 text-secondaryText font-light tracking-widest text-sm leading-relaxed">
          Are you sure you want to logout?
        </p>

        <div className="flex flex-col gap-4">
          <Button
            onClick={() => handleLogout()}
            styles="w-full !px-0"
          >
            Yes, Logout
          </Button>
          <button
            onClick={() => setShowConfirmDelete(false)}
            className="text-xs font-black uppercase tracking-[0.4em] text-accent/60 hover:text-gold transition-colors duration-500 py-3"
          >
            No, Stay
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmLogout;
