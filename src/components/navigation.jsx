


export const Navigation = ({ isOpen, onClose }) => {
  return (
    <>
      <div className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      <nav className={`fixed top-0 right-0 h-screen w-72 bg-gray-500 text-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-blue-600 p-4">
          <h2 className="text-lg font-semibold">Navigation</h2>
          <button onClick={onClose} className="rounded-md bg-blue-800 px-3 py-2 text-white hover:bg-blue-900">Close</button>
        </div>
        <div className="flex flex-col gap-4 p-6 text-lg">
          <a href="#home" onClick={onClose} className="hover:text-blue-900">Home</a>
          <a href="#about" onClick={onClose} className="hover:text-blue-900">About</a>
          <a href="#skills" onClick={onClose} className="hover:text-blue-900">Skills</a>
          <a href="#projects" onClick={onClose} className="hover:text-blue-900">Projects</a>
          <a href="#education" onClick={onClose} className="hover:text-blue-900">Education</a>
          <a href="#contact" onClick={onClose} className="hover:text-blue-900">Contact</a>
        </div>
      </nav>
    </>
  )
}