import { useAuth } from "../context/AuthContext";
import Button from "./Button";

export default function Navbar(){
  const {currentUser,logout} = useAuth();
  return(
    <header className="h-15 bg-white border-b flex items-center justify-between px-6 shadow-sm">
      <span className="text-xl font-bold font-serif text-blue-600">EduHub</span>

      {currentUser && (
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {currentUser.name}.<span className="capitalize">{currentUser.role}</span>
          </span>
          <Button variant="secondary" onClick={logout}>
            Logout
          </Button>
        </div>
      )}
    </header>
  );
}