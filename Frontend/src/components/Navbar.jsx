const Navbar = () => {
  return (
    <div className="fixed top-0 z-50 h-16 w-screen px-8 bg-white text-gray-800 flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <img
          src="/logo.png"
          alt="Logo"
          style={{ height: "45px", marginLeft: "auto" }}
        />
        <img
          src="/logo-text.png"
          alt="Logo"
          style={{ height: "32px", marginLeft: "auto" }}
        />
      </div>
      <div className="flex items-center space-x-4 mr-4">
        <div className="flex flex-col items-end text-xs font-semibold">
          <span className="text-primary">Name</span>
          <span className="text-gray-400">Department</span>
        </div>
        <img
          src="/user-photo.png"
          className="h-10 w-10 object-cover rounded-full"
          alt="user"
        />
      </div>
    </div>
  );
};

export default Navbar;
