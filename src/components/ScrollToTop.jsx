import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  // Scroll detect karega
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 200) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          className="fixed md:flex hidden bottom-6 right-6 z-50 bg-orange-600 hover:bg-orange-700 text-white p-4 rounded-lg shadow-lg transition duration-300"
        >
          <FaArrowUp className="text-2xl" />
        </button>
      )}
    </>
  );
};

export default ScrollToTop;
