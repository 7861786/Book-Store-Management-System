// import { Link } from "react-router-dom";
// import { HiMiniBars3CenterLeft, HiOutlineHeart, HiOutlineShoppingCart } from "react-icons/hi2";
// import { IoSearchOutline } from "react-icons/io5";
// import { HiOutlineUser } from "react-icons/hi";

// import avatarImg from "../assets/avatar.png"
// import { useState } from "react";
// import { useSelector } from "react-redux";
// import { useAuth } from "../context/AuthContext";

// const navigation = [
//     {name: "Dashboard", href:"/user-dashboard"},
//     {name: "Orders", href:"/orders"},
//     {name: "Cart Page", href:"/cart"},
//     {name: "Check Out", href:"/checkout"},
// ]

// const Navbar = () => {

//     const  [isDropdownOpen, setIsDropdownOpen] = useState(false)
//     const cartItems = useSelector(state => state.cart.cartItems);
   
//     const {currentUser, logout} = useAuth()
    
//     const handleLogOut = () => {
//         logout()
//     }

//     const token = localStorage.getItem('token');
  
//     return (
//         <header className="max-w-screen-2xl mx-auto px-4 py-6">
//             <nav className="flex justify-between items-center">
//                 {/* left side */}
//                 <div className="flex items-center md:gap-16 gap-4">
//                     <Link to="/">
//                         <HiMiniBars3CenterLeft className="size-6" />
//                     </Link>

//                     {/* search input */}
//                     <div className="relative sm:w-72 w-40 space-x-2">

//                         <IoSearchOutline className="absolute inline-block left-3 inset-y-2" />

//                         <input type="text" placeholder="Search here"
//                             className="bg-[#EAEAEA] w-full py-1 md:px-8 px-6 rounded-md focus:outline-none"
//                         />
//                     </div>
//                 </div>


//                 {/* rigth side */}
//                 <div className="relative flex items-center md:space-x-3 space-x-2">
//                     <div >
//                         {
//                             currentUser ? <>
//                             <button onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
//                                 <img src={avatarImg} alt="" className={`size-7 rounded-full ${currentUser ? 'ring-2 ring-blue-500' : ''}`} />
//                             </button>
//                             {/* show dropdowns */}
//                             {
//                                 isDropdownOpen && (
//                                     <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md z-40">
//                                         <ul className="py-2">
//                                             {
//                                                 navigation.map((item) => (
//                                                     <li key={item.name} onClick={() => setIsDropdownOpen(false)}>
//                                                         <Link to={item.href} className="block px-4 py-2 text-sm hover:bg-gray-100">
//                                                             {item.name}
//                                                         </Link>
//                                                     </li>
//                                                 ))
//                                             }
//                                             <li>
//                                                 <button
//                                                 onClick={handleLogOut}
//                                                 className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">Logout</button>
//                                             </li>
//                                         </ul>
//                                     </div>
//                                 )
//                             }
//                             </> : token ?  <Link to="/dashboard" className='border-b-2 border-primary'>Dashboard</Link> : (
//                                 <Link to="/login"> <HiOutlineUser className="size-6" /></Link>
//                             )
//                         }
//                     </div>
                    
//                     <button className="hidden sm:block">
//                         <HiOutlineHeart className="size-6" />
//                     </button>

//                     <Link to="/cart" className="bg-primary p-1 sm:px-6 px-2 flex items-center rounded-sm">
//                         <HiOutlineShoppingCart className='' />
//                         {
//                             cartItems.length > 0 ?  <span className="text-sm font-semibold sm:ml-1">{cartItems.length}</span> :  <span className="text-sm font-semibold sm:ml-1">0</span>
//                         }
                        
                       
//                     </Link>
//                 </div>
//             </nav>
//         </header>
//     )
// }

// export default Navbar;



// import { Link, useNavigate } from "react-router-dom";
// import { HiMiniBars3CenterLeft, HiOutlineHeart, HiOutlineShoppingCart } from "react-icons/hi2";
// import { IoSearchOutline } from "react-icons/io5";
// import { HiOutlineUser } from "react-icons/hi";

// import avatarImg from "../assets/avatar.png"
// import { useState, useEffect, useRef } from "react";
// import { useSelector } from "react-redux";
// import { useAuth } from "../context/AuthContext";
// import { useFetchAllBooksQuery } from "../redux/features/books/booksApi";

// const navigation = [
//     {name: "Dashboard", href:"/user-dashboard"},
//     {name: "Orders", href:"/orders"},
//     {name: "Cart Page", href:"/cart"},
//     {name: "Check Out", href:"/checkout"},
// ]

// const Navbar = () => {

//     const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//     const [searchQuery, setSearchQuery] = useState("");
//     const [searchResults, setSearchResults] = useState([]);
//     const [isSearchOpen, setIsSearchOpen] = useState(false);
//     const searchRef = useRef(null);

//     const cartItems = useSelector(state => state.cart.cartItems);
//     const { currentUser, logout } = useAuth();
//     const navigate = useNavigate();

//     // Fetch all books from the API
//     const { data: books = [] } = useFetchAllBooksQuery();

//     const handleLogOut = () => {
//         logout();
//     }

//     const token = localStorage.getItem('token');

//     // Search logic — filter books as user types
//     useEffect(() => {
//         if (searchQuery.trim() === "") {
//             setSearchResults([]);
//             setIsSearchOpen(false);
//             return;
//         }

//         const query = searchQuery.toLowerCase();
//         const filtered = books.filter(book =>
//             book.title?.toLowerCase().includes(query) ||
//             book.author?.toLowerCase().includes(query) ||
//             book.category?.toLowerCase().includes(query)
//         );
//         setSearchResults(filtered);
//         setIsSearchOpen(true);
//     }, [searchQuery, books]);

//     // Close search dropdown when clicking outside
//     useEffect(() => {
//         const handleClickOutside = (e) => {
//             if (searchRef.current && !searchRef.current.contains(e.target)) {
//                 setIsSearchOpen(false);
//             }
//         };
//         document.addEventListener("mousedown", handleClickOutside);
//         return () => document.removeEventListener("mousedown", handleClickOutside);
//     }, []);

//     const handleBookClick = (id) => {
//         setSearchQuery("");
//         setIsSearchOpen(false);
//         navigate(`/books/${id}`);
//     };

//     return (
//         <header className="max-w-screen-2xl mx-auto px-4 py-6">
//             <nav className="flex justify-between items-center">
//                 {/* left side */}
//                 <div className="flex items-center md:gap-16 gap-4">
//                     <Link to="/">
//                         <HiMiniBars3CenterLeft className="size-6" />
//                     </Link>

//                     {/* search input */}
//                     <div className="relative sm:w-72 w-40 space-x-2" ref={searchRef}>
//                         <IoSearchOutline className="absolute inline-block left-3 inset-y-2" />

//                         <input
//                             type="text"
//                             placeholder="Search here"
//                             value={searchQuery}
//                             onChange={(e) => setSearchQuery(e.target.value)}
//                             className="bg-[#EAEAEA] w-full py-1 md:px-8 px-6 rounded-md focus:outline-none"
//                         />

//                         {/* Search Results Dropdown */}
//                         {isSearchOpen && (
//                             <div className="absolute top-full left-0 w-full mt-1 bg-white shadow-lg rounded-md z-50 max-h-72 overflow-y-auto border border-gray-200">
//                                 {searchResults.length > 0 ? (
//                                     searchResults.map((book) => (
//                                         <div
//                                             key={book._id}
//                                             onClick={() => handleBookClick(book._id)}
//                                             className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                                         >
//                                             {book.coverImage && (
//                                                 <img
//                                                     src={book.coverImage}
//                                                     alt={book.title}
//                                                     className="w-8 h-10 object-cover rounded"
//                                                 />
//                                             )}
//                                             <div>
//                                                 <p className="text-sm font-medium text-gray-800 line-clamp-1">{book.title}</p>
//                                                 <p className="text-xs text-gray-500">{book.author || book.category}</p>
//                                             </div>
//                                             <span className="ml-auto text-sm font-semibold text-blue-600">
//                                                 ${book.newPrice}
//                                             </span>
//                                         </div>
//                                     ))
//                                 ) : (
//                                     <div className="px-4 py-3 text-sm text-gray-500 text-center">
//                                         No books found for "<strong>{searchQuery}</strong>"
//                                     </div>
//                                 )}
//                             </div>
//                         )}
//                     </div>
//                 </div>

//                 {/* right side */}
//                 <div className="relative flex items-center md:space-x-3 space-x-2">
//                     <div>
//                         {
//                             currentUser ? <>
//                             <button onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
//                                 <img src={avatarImg} alt="" className={`size-7 rounded-full ${currentUser ? 'ring-2 ring-blue-500' : ''}`} />
//                             </button>
//                             {/* show dropdowns */}
//                             {
//                                 isDropdownOpen && (
//                                     <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md z-40">
//                                         <ul className="py-2">
//                                             {
//                                                 navigation.map((item) => (
//                                                     <li key={item.name} onClick={() => setIsDropdownOpen(false)}>
//                                                         <Link to={item.href} className="block px-4 py-2 text-sm hover:bg-gray-100">
//                                                             {item.name}
//                                                         </Link>
//                                                     </li>
//                                                 ))
//                                             }
//                                             <li>
//                                                 <button
//                                                 onClick={handleLogOut}
//                                                 className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">Logout</button>
//                                             </li>
//                                         </ul>
//                                     </div>
//                                 )
//                             }
//                             </> : token ? <Link to="/dashboard" className='border-b-2 border-primary'>Dashboard</Link> : (
//                                 <Link to="/login"> <HiOutlineUser className="size-6" /></Link>
//                             )
//                         }
//                     </div>

//                     <button className="hidden sm:block">
//                         <HiOutlineHeart className="size-6" />
//                     </button>

//                     <Link to="/cart" className="bg-primary p-1 sm:px-6 px-2 flex items-center rounded-sm">
//                         <HiOutlineShoppingCart className='' />
//                         {
//                             cartItems.length > 0 ? <span className="text-sm font-semibold sm:ml-1">{cartItems.length}</span> : <span className="text-sm font-semibold sm:ml-1">0</span>
//                         }
//                     </Link>
//                 </div>
//             </nav>
//         </header>
//     )
// }

// export default Navbar;



import { Link, useNavigate } from "react-router-dom";
import { HiMiniBars3CenterLeft, HiOutlineHeart, HiOutlineShoppingCart } from "react-icons/hi2";
import { IoSearchOutline } from "react-icons/io5";
import { HiOutlineUser } from "react-icons/hi";

import avatarImg from "../assets/avatar.png";
import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";
import { useFetchAllBooksQuery } from "../redux/features/books/booksApi";

const navigation = [
    { name: "Dashboard", href: "/user-dashboard" },
    { name: "Orders", href: "/orders" },
    { name: "Cart Page", href: "/cart" },
    { name: "Check Out", href: "/checkout" },
];

const Navbar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [token, setToken] = useState(null);
    const searchRef = useRef(null);

    const cartItems = useSelector(state => state.cart.cartItems);
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    // Fetch all books from the API
    const { data: books = [] } = useFetchAllBooksQuery();

    // Safely check localStorage on client-side mount only
    useEffect(() => {
        setToken(localStorage.getItem('token'));
    }, []);

    const handleLogOut = () => {
        logout();
    };

    // Search logic — filter books as user types
    useEffect(() => {
        if (!searchQuery.trim()) {
            setSearchResults([]);
            setIsSearchOpen(false);
            return;
        }

        const query = searchQuery.toLowerCase();
        const filtered = books.filter(book =>
            book.title?.toLowerCase().includes(query) ||
            book.author?.toLowerCase().includes(query) ||
            book.category?.toLowerCase().includes(query)
        );
        setSearchResults(filtered);
        setIsSearchOpen(true);
    }, [searchQuery, JSON.stringify(books)]);

    // Close search dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setIsSearchOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleBookClick = (id) => {
        setSearchQuery("");
        setIsSearchOpen(false);
        navigate(`/books/${id}`);
    };

    return (
        <header className="max-w-screen-2xl mx-auto px-4 py-6">
            <nav className="flex justify-between items-center">
                {/* left side */}
                <div className="flex items-center md:gap-16 gap-4">
                    <Link to="/">
                        <HiMiniBars3CenterLeft className="size-6" />
                    </Link>

                    {/* search input */}
                    <div className="relative sm:w-72 w-40 space-x-2" ref={searchRef}>
                        <IoSearchOutline className="absolute inline-block left-3 inset-y-2" />

                        <input
                            type="text"
                            placeholder="Search here"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-[#EAEAEA] w-full py-1 md:px-8 px-6 rounded-md focus:outline-none"
                        />

                        {/* Search Results Dropdown */}
                        {isSearchOpen && (
                            <div className="absolute top-full left-0 w-full mt-1 bg-white shadow-lg rounded-md z-50 max-h-72 overflow-y-auto border border-gray-200">
                                {searchResults.length > 0 ? (
                                    searchResults.map((book) => (
                                        <div
                                            key={book._id}
                                            onClick={() => handleBookClick(book._id)}
                                            className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                        >
                                            {book.coverImage && (
                                                <img
                                                    src={book.coverImage}
                                                    alt={book.title}
                                                    className="w-8 h-10 object-cover rounded"
                                                />
                                            )}
                                            <div>
                                                <p className="text-sm font-medium text-gray-800 line-clamp-1">{book.title}</p>
                                                <p className="text-xs text-gray-500">{book.author || book.category}</p>
                                            </div>
                                            <span className="ml-auto text-sm font-semibold text-blue-600">
                                                ${book.newPrice}
                                            </span>
                                        </div>
                                    ))
                                ) : (
                                    <div className="px-4 py-3 text-sm text-gray-500 text-center">
                                        No books found for "<strong>{searchQuery}</strong>"
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* right side */}
                <div className="relative flex items-center md:space-x-3 space-x-2">
                    <div>
                        {currentUser ? (
                            <>
                                <button onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                                    <img
                                        src={avatarImg}
                                        alt=""
                                        className={`size-7 rounded-full ${currentUser ? 'ring-2 ring-blue-500' : ''}`}
                                    />
                                </button>
                                {/* show dropdowns */}
                                {isDropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md z-40">
                                        <ul className="py-2">
                                            {navigation.map((item) => (
                                                <li key={item.name} onClick={() => setIsDropdownOpen(false)}>
                                                    <Link to={item.href} className="block px-4 py-2 text-sm hover:bg-gray-100">
                                                        {item.name}
                                                    </Link>
                                                </li>
                                            ))}
                                            <li>
                                                <button
                                                    onClick={handleLogOut}
                                                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                                                >
                                                    Logout
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </>
                        ) : token ? (
                            <Link to="/dashboard" className="border-b-2 border-primary">
                                Dashboard
                            </Link>
                        ) : (
                            <Link to="/login">
                                <HiOutlineUser className="size-6" />
                            </Link>
                        )}
                    </div>

                    <button className="hidden sm:block">
                        <HiOutlineHeart className="size-6" />
                    </button>

                    <Link to="/cart" className="bg-primary p-1 sm:px-6 px-2 flex items-center rounded-sm">
                        <HiOutlineShoppingCart className="" />
                        <span className="text-sm font-semibold sm:ml-1">
                            {cartItems?.length || 0}
                        </span>
                    </Link>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
