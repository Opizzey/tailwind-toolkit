// ProfileCard.jsx
// A responsive profile card built with TailwindCSS utility classes

const ProfileCard = () => {
  return (
    // Full screen container — centered, light gray background
    <div className="min-h-screen bg-gray-100 flex 
      items-center justify-center p-6">

      {/* Card — white background, rounded, shadow, max width */}
      <div className="bg-white rounded-2xl shadow-lg 
        p-8 max-w-sm w-full text-center">

        {/* Avatar — circle with initials */}
        <div className="w-24 h-24 rounded-full 
          bg-indigo-500 mx-auto mb-4 flex 
          items-center justify-center">
          <span className="text-white text-3xl font-bold">
            D
          </span>
        </div>

        {/* Name */}
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          Dennis Opiyo
        </h1>

        {/* Role */}
        <p className="text-indigo-500 font-medium mb-4">
          Front-End Developer
        </p>

        {/* Bio */}
        <p className="text-gray-500 text-sm mb-6">
          Building clean, responsive interfaces with 
          React and TailwindCSS. Based in Nairobi, Kenya.
        </p>

        {/* Skills tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          <span className="bg-indigo-100 text-indigo-600 
            text-xs font-medium px-3 py-1 rounded-full">
            React
          </span>
          <span className="bg-indigo-100 text-indigo-600 
            text-xs font-medium px-3 py-1 rounded-full">
            TailwindCSS
          </span>
          <span className="bg-indigo-100 text-indigo-600 
            text-xs font-medium px-3 py-1 rounded-full">
            JavaScript
          </span>
        </div>

        {/* Button — hover effect and smooth transition */}
        <button
        onClick={() => window.open(
            'https://linkedin.com/in/dennis-opiyo-8725b8146',
            '_blank'
        )}
        className="w-full bg-indigo-500 
        hover:bg-indigo-600 text-white font-semibold 
        py-2 px-4 rounded-xl transition duration-300 
        ease-in-out cursor-pointer">
        Connect with me
        </button>

      </div>
    </div>
  );
};

export default ProfileCard;