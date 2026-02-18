"use client"
import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { Navbar, NavItem, NavLink, Collapse, NavbarToggler } from 'reactstrap';
import './NavigationBar.css';
import LogoImage from '../LogoImage';
import { IoSearch } from 'react-icons/io5';
import { MdOutlineShoppingCart } from 'react-icons/md';
import { FaRegUser, FaUserCircle, FaShoppingBag, FaSignOutAlt, FaBars } from 'react-icons/fa';
import { RiArrowDropDownLine, RiCloseLine } from "react-icons/ri";
import { IoIosLogIn } from "react-icons/io";
import CartSidebar from '../Card/CardSideBar';
import ProductSearchModal from './ProductSeachModal';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useGetApiCall } from '@/hooks/useGetApi';
import { CUSTOMER_LOGOUT, GET_ALL_MENU, GET_CUSTOMER_PROFILE } from '@/constant';
import { useCustomPostApi } from '@/hooks/CustomerHooks/useCustomPostApi';
import { useDispatch, useSelector } from "react-redux"
import { AddToCartHide } from '../../store/actions/CartActions/AddToCardAction';
import { PiAddressBookDuotone } from "react-icons/pi";
import { useCustomGetApi } from '@/hooks/CustomerHooks/useCustomGetApi';

const NavbarComponent = () => {
  // Redux state and actions
  const dispatch = useDispatch();
  const { IsSideBarOpen, } = useSelector((state) => state.AddToCart);
  const { CartCount } = useSelector((state) => state?.AllCartDetails);

  // API hooks
  const { postData: UserSignOut } = useCustomPostApi(false, "Logged Out Successfully");
  //  defining the get customer info api
  const { apifunc, data } = useGetApiCall();



  // State management
  const [selectedTitle, setSelectTitle] = useState("");
  const [Menu, setMenu] = useState([]);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(null);
  // const [UserLoggedIn, setUserLoggedIn] = useState(false)

  // Refs
  const dropdownRef = useRef(null);
  const navbarRef = useRef(null);
  let UserLoggedIn = typeof window !== 'undefined'
    ? JSON.parse(localStorage.getItem("customer_token"))
    : false
  // Router hooks
  const router = useRouter();
  const pathname = usePathname();

  // Toggle mobile menu
  const toggleMobileMenu = (id) => {
    setMobileMenuOpen(mobileMenuOpen === id ? null : id);
  };

  // Toggle navbar for mobile
  const toggleNavbar = () => setIsOpen(!isOpen);

  const components = [
    {
      title: "product_search",
      comp: <ProductSearchModal toggle={() => setSelectTitle("")} onClick={() => setSelectTitle("")} />
    }
  ]

  // Handlers
  const hideSidebar = useCallback(() => {
    dispatch(AddToCartHide());
  }, [dispatch]);

  const toggle = useCallback(() => setSelectTitle(""), []);

  const ReturnComponent = useCallback((title) => {
    const component = components.find((ele) => ele.title === title);
    return component ? component.comp : <></>;
  }, [components]);

  // Pathname utility
  const getPathSegments = useCallback(() => {
    if (!pathname) return [];
    return pathname.split('/').filter(Boolean);
  }, [pathname]);

  useEffect(() => {
    const isLoggedIn = typeof window !== 'undefined'
      ? JSON.parse(localStorage.getItem("customer_token"))
      : false;
    // setUserLoggedIn(isLoggedIn)
  }, [router])

  // Menu data transformation
  useEffect(() => {
    if (!data) return;

    // const updatedData = [...data, {
    //   category: "All",
    //   category_slug: "all",
    //   subCategories: [],
    //   isShow: false
    // }];

    const newData = data.map((ele) => ({
      id: ele?.id,
      category: ele?.category || ele?.name, // handles both cases
      category_slug: ele?.category_slug || ele?.slug, // handles both cases
      subCategories: ele?.sub_categories?.map((sub) => ({
        name: sub.name?.replace(/Collection\d*/g, '').trim(),
        slug: sub.slug
      })) || [],
      isShow: false
    }));

    setMenu(newData);
  }, [data]);

  // Fetch menu on mount
  useEffect(() => {
    apifunc(GET_ALL_MENU);
  }, [apifunc]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowUserDropdown(false);
      }
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Menu handlers
  const OnMouseEnter = useCallback((id) => {
    setMenu(arr => arr.map(i => ({
      ...i,
      isShow: i.id === id ? true : i.isShow
    })));
  }, []);

  const OnMouseLeave = useCallback((id) => {
    setMenu(arr => arr.map(i => ({
      ...i,
      isShow: i.id === id ? false : i.isShow
    })));
  }, []);

  // User dropdown content
  const renderUserDropdown = useCallback(() => {
    const isLoggedIn = typeof window !== 'undefined'
      ? JSON.parse(localStorage.getItem("customer_token"))
      : false;

    const handleLogout = async () => {
      const isLogggedOut = await UserSignOut(CUSTOMER_LOGOUT, "", true);
      if (isLogggedOut) {
        setShowUserDropdown(false);
        localStorage.removeItem("customer_token");
        // sessionStorage.removeItem("prevPath");
        router.push("/signin");
      }
    };

    return isLoggedIn ? (
      <div className="d-flex flex-column">
        <Link
          href="/profile"
          className="dropdown-item d-flex align-items-center px-3 py-2 text-decoration-none text-dark hover-bg-light"
          onClick={() => {
            setShowUserDropdown(false);
            setIsOpen(false);
          }}
        >
          <FaUserCircle className="me-2 text-danger" size={16} />
          <span className="font-weight-medium">Manage Profile</span>
        </Link>

        <Link
          href="/manage-orders"
          className="dropdown-item d-flex align-items-center px-3 pb-2 text-decoration-none text-dark hover-bg-light"
          onClick={() => {
            setShowUserDropdown(false);
            setIsOpen(false);
          }}
        >
          <FaShoppingBag className="me-2 text-danger" size={16} />
          <span className="font-weight-medium">My Orders</span>
        </Link>

        <Link
          href="/address"
          className="dropdown-item d-flex align-items-center px-3 pb-2 text-decoration-none text-dark hover-bg-light"
          onClick={() => {
            setShowUserDropdown(false);
            setIsOpen(false);
          }}
        >
          <PiAddressBookDuotone className="me-2 text-danger" size={20} />
          <span className="font-weight-medium">Address</span>
        </Link>

        <button
          className="dropdown-item d-flex align-items-center px-3 text-decoration-none text-dark border-0 bg-white hover-bg-light"
          onClick={handleLogout}
        >
          <FaSignOutAlt className="me-2 text-danger" size={16} />
          <span className="font-weight-medium">Logout</span>
        </button>
      </div>
    ) : (
      <div className="d-flex flex-column">
        <Link
          href="/signin"
          className="dropdown-item d-flex align-items-center px-3 text-decoration-none text-dark hover-bg-light"
          onClick={() => {
            setShowUserDropdown(false);
            setIsOpen(false);
          }}
        >
          <IoIosLogIn className="me-2 text-primary" size={16} />
          <span className="font-weight-medium">SignIn</span>
        </Link>
        <Link
          href="/signup"
          className="dropdown-item d-flex align-items-center px-3 py-1 text-decoration-none text-dark hover-bg-light"
          onClick={() => {
            setShowUserDropdown(false);
            setIsOpen(false);
          }}
        >
          <IoIosLogIn className="me-2 text-primary" size={16} />
          <span className="font-weight-medium">SignUp</span>
        </Link>
      </div>
    );
  }, [UserSignOut, router]);

  return (
    <div className="sticky-top bg-white" ref={navbarRef}>
      <Navbar expand="lg" className="custom-navbar container-fluid bg-white border-bottom py-2">
        {/* Mobile menu button */}
        <div className="d-flex d-lg-none align-items-center">
          <NavbarToggler onClick={toggleNavbar} className="border-0 shadow-none"
            style={{ outline: 'none' }}>
            {isOpen ? <RiCloseLine size={24} /> : <FaBars size={20} />}
          </NavbarToggler>
        </div>

        {/* Logo - centered on mobile */}
        <NavItem className="logo-container mx-auto mx-lg-0">
          <div className="brand-logo">
            <LogoImage logo={"Mesmerizing-Silver-Final-Logo.png"} />
          </div>
        </NavItem>

        {/* Desktop Menu */}
        <div className='d-none d-lg-flex  ms-auto '>
          {Menu.map((item) => {
            const segments = getPathSegments();
            const isActiveCategory = segments[1] === item.category_slug;

            return (
              <NavItem
                key={item.id}
                className='position-relative'
                onMouseEnter={() => OnMouseEnter(item.id)}
                onMouseLeave={() => OnMouseLeave(item.id)}
              >
                <NavLink
                  onClick={() => router.push(`/collections/${item.category_slug}`)}
                  className={`NavLink ${isActiveCategory ? "text-danger" : "text-black"}`}
                  href="#"
                >
                  {item.category}
                  {item.subCategories?.length >= 1 && (
                    <RiArrowDropDownLine style={{ width: "18px", height: "18px" }} />
                  )}
                </NavLink>

                {(item.isShow && item.subCategories?.length >= 1) && (
                  <ul className='Navdropdown d-flex flex-column p-2 shadow bg-white'>
                    {item.subCategories.map((subItems) => {
                      const isActiveSubcategory = (
                        segments[2] === subItems.slug &&
                        segments[1] === item.category_slug
                      );

                      return (
                        <Link
                          key={subItems.slug}
                          href={`/collections/${item.category_slug}/${subItems.slug}`}
                          className={`mt-2 ${isActiveSubcategory ? "text-danger" : "text-black"}`}
                        >
                          {subItems.name}
                        </Link>
                      );
                    })}
                  </ul>
                )}
              </NavItem>
            );
          })}
        </div>

        {/* Icons - search, user, cart */}
        <div className="d-flex align-items-center justify-content-center align-content-center ms-auto gap-3">
          {/* Search Icon */}
          <NavLink
            href="#"
            className="d-flex align-items-center justify-content-center"
            style={{ marginRight: "0px" }}
            onClick={() => setSelectTitle("product_search")}
          >
            <IoSearch style={{ width: "22px", height: "22px" }} />
          </NavLink>

          {/* User Dropdown */}
          <div className="position-relative" ref={dropdownRef}>
            <Link
              href="#"
              className="p-0"
              onClick={() => setShowUserDropdown(!showUserDropdown)}
            >
              <div className="d-flex align-items-center justify-content-center text-black">
                <FaRegUser style={{ width: "20px", height: "20px" }} />
                {!UserLoggedIn && <span style={{ fontSize: "16px" }} className='mb-0 pb-0 ms-1 fw-bold text-black'>Signin</span>}
              </div>
            </Link>

            {showUserDropdown && (
              <div
                className="shadow-lg bg-white position-absolute rounded-3 py-2"
                style={{
                  minWidth: "180px",
                  right: 0,
                  top: "36px",
                  zIndex: 1000,
                  border: "1px solid rgba(0,0,0,0.05)",
                }}
                onMouseLeave={() => setShowUserDropdown(false)}
              >
                {renderUserDropdown()}
              </div>
            )}
          </div>

          {/* Cart Icon with Badge */}
          <Link href="/cart" className="position-relative d-flex align-items-center align-content-center mt-1  mb-0">
            <div className='d-flex justify-content-center align-items-center'>
              <MdOutlineShoppingCart style={{ width: "22px", height: "22px", color: "black" }} />
              {/* <h6 style={{ fontSize: "16px" }} className='mb-0 pb-0 fw-bold text-black'>Cart</h6> */}
            </div>
            <span
              className="badge rounded-circle bg-danger position-absolute d-flex align-items-center justify-content-center"
              style={{
                top: "-18px",
                right: "0px",
                width: "20px",
                height: "20px",
                fontSize: "12px",
              }}
            >
              {CartCount}
            </span>
          </Link>
        </div>


        {ReturnComponent(selectedTitle)}
        {IsSideBarOpen && <CartSidebar toggle={hideSidebar} />}
      </Navbar>

      {/* Mobile Menu Collapse */}
      <Collapse isOpen={isOpen} navbar className="bg-white border-top d-lg-none shadow-lg">
        <div className="container-fluid py-2">
          {Menu.map((item) => {
            const segments = getPathSegments();
            const isActiveCategory = segments[1] === item.category_slug;

            return (
              <div key={item.id} className="mb-2 ">
                <div
                  className="d-flex justify-content-between align-items-center py-2 border-bottom"
                  onClick={() => toggleMobileMenu(item.id)}
                >
                  <NavLink
                    onClick={() => {
                      router.push(`/collections/${item.category_slug}`)
                      setIsOpen(false)
                    }}
                    className={`NavLink ${isActiveCategory ? "text-danger" : "text-black"} mb-0`}
                    href="#"

                  >
                    {item.category}
                  </NavLink>
                  {item.subCategories?.length >= 1 && (
                    <RiArrowDropDownLine
                      style={{
                        width: "24px",
                        height: "24px",
                        transform: mobileMenuOpen === item.id ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.3s ease"
                      }}
                    />
                  )}
                </div>

                {mobileMenuOpen === item.id && item.subCategories?.length >= 1 && (
                  <div className="ps-3 py-2">
                    {item.subCategories.map((subItems) => {
                      const isActiveSubcategory = (
                        segments[2] === subItems.slug &&
                        segments[1] === item.category_slug
                      );

                      return (
                        <Link
                          key={subItems.slug}
                          href={`/collections/${item.category_slug}/${subItems.slug}`}
                          className={`d-block py-2 ${isActiveSubcategory ? "text-danger" : "text-black"}`}
                          onClick={() => setIsOpen(false)}
                        >
                          {subItems.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* Mobile User Menu */}
          <div className="mt-3 pt-3 border-top">
            <h6 className="px-3 mb-1 border-bottom">Account</h6>
            {renderUserDropdown()}
          </div>
        </div>
      </Collapse>
    </div>
  );
};

export default React.memo(NavbarComponent);