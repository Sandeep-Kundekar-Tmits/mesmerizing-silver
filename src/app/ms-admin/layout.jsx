"use client"
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState, useCallback } from 'react';
import {
    Navbar,
    NavbarBrand,
    Nav,
    NavItem,
    NavLink,
    Collapse,
    Button,
    Container,
    Row,
    Col
} from 'reactstrap';

// Icons
import { FaRegUser, FaChevronDown, FaChevronRight, FaRegPaperPlane } from 'react-icons/fa';
import { RiMenu3Line } from 'react-icons/ri';
import { FiUser } from "react-icons/fi";
import { FiLogOut } from "react-icons/fi";
import { RiCouponLine } from "react-icons/ri";
import { TbMapPinCode } from "react-icons/tb";
import { useMemo } from "react";
import {
    LuUsers, LuClipboardCheck
} from "react-icons/lu";
import {
    BiSolidCategory
} from "react-icons/bi";
import {
    BsBoxSeam
} from "react-icons/bs";
import {
    IoHomeOutline
} from "react-icons/io5";

import {
    MdCategory, MdCollectionsBookmark, MdOutlineImage, MdOutlineLocalOffer, MdOutlineCancel
} from "react-icons/md";
import {
    AiOutlineAppstore, AiOutlineShoppingCart, AiOutlineClockCircle, AiOutlineCheckCircle, AiOutlineCloseCircle, AiOutlineStop
} from "react-icons/ai";
import {
    FaBoxOpen, FaShippingFast, FaStar, FaThLarge
} from "react-icons/fa";

export default function Layout({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [expandedMenus, setExpandedMenus] = useState({
        'Menu Management': false,
        'Home Page': false
    });

    // Sidebar items with nested structure
    const sidebarItems = useMemo(
      () => [
        // {
        //     name: 'Back-Office User',
        //     path: 'back-office-user',
        //     icon: <FiUser className="sidebar-icon" />
        // },
        {
          name: "Customer",
          path: "customer",
          icon: <LuUsers className="sidebar-icon" />,
        },
        {
          name: "Menu Management",
          icon: <BiSolidCategory className="sidebar-icon" />,
          children: [
            {
              name: "Category",
              path: "category",
              icon: <MdCategory className="sidebar-icon" />,
            },
            {
              name: "Collection",
              path: "sub-category",
              icon: <MdCollectionsBookmark className="sidebar-icon" />,
            },
          ],
        },
        {
          name: "Products",
          path: "products",
          icon: <BsBoxSeam className="sidebar-icon" />,
        },
        {
          name: "Home Page",
          icon: <IoHomeOutline className="sidebar-icon" />,
          children: [
            {
              name: "Slider Banner",
              path: "slider-banner",
              icon: <MdOutlineImage className="sidebar-icon" />,
            },
            {
              name: "Offers Banners",
              path: "offers-banner",
              icon: <MdOutlineLocalOffer className="sidebar-icon" />,
            },
            {
              name: "Category/SubCategory Banners",
              path: "category-banner",
              icon: <AiOutlineAppstore className="sidebar-icon" />,
            },
            {
              name: "Best Seller Products",
              path: "best-seller-product",
              icon: <FaStar className="sidebar-icon" />,
            },
            {
              name: "Category Featured Products",
              path: "category-featured-product",
              icon: <FaThLarge className="sidebar-icon" />,
            },
          ],
        },
        {
          name: "Order",
          path: "order",
          icon: <LuClipboardCheck className="sidebar-icon" />,
          children: [
            {
              name: "Placed Orders",
              path: "placed-orders",
              icon: <FaBoxOpen className="sidebar-icon" />,
            },
            {
              name: "Processing Orders",
              path: "processing-orders",
              icon: <AiOutlineShoppingCart className="sidebar-icon" />,
            },
            {
              name: "Shipped Orders",
              path: "shipped-orders",
              icon: <FaShippingFast className="sidebar-icon" />,
            },
            {
              name: "Delivered Orders",
              path: "delivered-orders",
              icon: <AiOutlineCheckCircle className="sidebar-icon" />,
            },
            {
              name: "Pending Orders",
              path: "pending-orders",
              icon: <AiOutlineClockCircle className="sidebar-icon" />,
            },
            {
              name: "Failed Orders",
              path: "failed-orders",
              icon: <AiOutlineStop className="sidebar-icon" />,
            },
            {
              name: "Cancelled Orders",
              path: "cancelled-orders",
              icon: <MdOutlineCancel className="sidebar-icon" />,
            },
          ],
        },
        {
          name: "Coupon",
          path: "coupon",
          icon: <RiCouponLine className="sidebar-icon" />,
        },
        {
          name: "Subscriptions",
          path: "subscriptions",
          icon: <FaRegPaperPlane className="sidebar-icon" />,
        },
        {
          name: "Logout",
          icon: <FiLogOut className="sidebar-icon" />,
          action: "logout",
        },

        // {
        //     name: 'Pincode',
        //     path: 'pincode',
        //     icon: <TbMapPinCode className="sidebar-icon" />
        // }
      ],
      [],
    );
    // Check authentication
    useEffect(() => {
        const accessToken = localStorage.getItem('access_token');
        if (!accessToken && !pathname.endsWith("/ms-admin")) {
            router.push("/ms-admin");
        }
    }, [pathname, router]);

    const toggleSidebar = useCallback(() => {
        setSidebarOpen(prev => !prev);
    }, []);

    const toggleMenu = useCallback((menuName) => {
        setExpandedMenus(prev => ({
            ...prev,
            [menuName]: !prev[menuName]
        }));
    }, []);

    const isActive = useCallback(
      (path) => {
        if (!path) return false;
        return pathname === `/ms-admin/${path}`;
      },
      [pathname],
    );

    const handleLogout = useCallback(() => {
      // Remove only tokens
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");

      
      // Redirect to login page
      router.push("/ms-admin");
    }, [router]);

    const renderNavItem = useCallback((item) => {
        const hasChildren = item.children && item.children.length > 0;
        const isExpanded = expandedMenus[item.name];
        
        return (
          <React.Fragment key={item.name}>
            <NavItem>
              <NavLink
                onClick={() => {
                  if (item.action === "logout") {
                    handleLogout();
                  } else if (hasChildren) {
                    toggleMenu(item.name);
                  } else {
                    router.push(`/ms-admin/${item.path}`);
                  }
                }}
                className={`sidenav-item ${
                  isActive(item.path) ||
                  (hasChildren &&
                    item.children.some((child) => isActive(child.path)))
                    ? "active"
                    : ""
                }`}
                style={{ cursor: "pointer" }}
              >
                <div className="d-flex align-items-center">
                  {item.icon}
                  {sidebarOpen && (
                    <span className="ms-2 d-flex align-items-center w-100 justify-content-between">
                      <span>{item.name}</span>
                      {hasChildren && (
                        <span>
                          {isExpanded ? (
                            <FaChevronDown size={12} />
                          ) : (
                            <FaChevronRight size={12} />
                          )}
                        </span>
                      )}
                    </span>
                  )}
                </div>
              </NavLink>
            </NavItem>

            {/* Render children when expanded */}
            {hasChildren && isExpanded && sidebarOpen && (
              <div className="sidebar-submenu " style={{ marginLeft: "-25px" }}>
                {item.children.map((child) => (
                  <NavItem key={child.name}>
                    <NavLink
                      onClick={() => router.push(`/ms-admin/${child.path}`)}
                      className={`sidenav-subitem ${
                        isActive(child.path) ? "active" : ""
                      }`}
                      style={{ cursor: "pointer" }}
                    >
                      <div className="d-flex align-items-center">
                        {child.icon && (
                          <span className="me-2 d-flex align-items-center">
                            {child.icon}
                          </span>
                        )}
                        <span>{child.name}</span>
                      </div>
                    </NavLink>
                  </NavItem>
                ))}
              </div>
            )}
          </React.Fragment>
        );
    }, [sidebarOpen, expandedMenus, isActive, toggleMenu, router]);


    return (
        <div className="admin-layout">
            <Container fluid className="h-100 p-0">
                <Row className="g-0 h-100">
                    {/* Sidebar */}
                    {!pathname.endsWith("/ms-admin") && (
                        <Col
                            xs="auto"
                            className={`sidebar bg-dark ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}
                        >
                            <div className="sidebar-header">
                                <RiMenu3Line
                                    className="sidebar-toggle text-white"
                                    onClick={toggleSidebar}
                                />
                            </div>

                            <Nav vertical className="mt-3">
                                {sidebarItems.map(item => renderNavItem(item))}
                            </Nav>
                        </Col>
                    )}

                    {/* Main Content */}
                    <Col className="main-content bg-white">
                        {children}
                    </Col>
                </Row>
            </Container>

            <style jsx global>{`
        :root {
          --sidebar-width: 250px;
          --sidebar-collapsed-width: 60px;
          --sidebar-bg: #343a40;
          --sidebar-text: #ffffff;
          --sidebar-active-bg: rgba(255, 255, 255, 0.1);
          --sidebar-hover-bg: rgba(255, 255, 255, 0.05);
          --transition-speed: 0.3s;
        }
        
        .admin-layout {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background-color: #f8f9fa;
        }
        
        .sidebar {
          width: var(--sidebar-width);
          height: 100vh;
          position: sticky;
          top: 0;
          left: 0;
          transition: width var(--transition-speed) ease;
          overflow-y: auto;
          z-index: 1000;
        }
        
        .sidebar-collapsed {
          width: var(--sidebar-collapsed-width);
        }
        
        .sidebar-header {
          padding: 0.75rem 1rem;
          display: flex;
          justify-content: flex-end;
          position: sticky;
          top: 0;
          background-color: var(--sidebar-bg);
          z-index: 1;
        }
        
        .sidebar-toggle {
          cursor: pointer;
          font-size: 1.5rem;
          transition: transform var(--transition-speed) ease;
        }
        
        .sidebar-toggle:hover {
          transform: scale(1.1);
        }
        
        .sidebar-icon {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }
        
        .sidenav-item {
          color: var(--sidebar-text) !important;
          padding: 0.75rem 1rem;
          margin: 0.25rem 0;
          border-radius: 0.25rem;
          transition: all var(--transition-speed) ease;
          text-decoration: none !important;
        }
        
        .sidenav-item:hover {
          background-color: var(--sidebar-hover-bg);
        }
        
        .sidenav-item.active {
          background-color: blue;
           border-radius: 15px;
          font-weight: 500;
        }
        
        .sidebar-submenu {
          padding-left: 1.5rem;
        }
        
        .sidenav-subitem {
          color: var(--sidebar-text) !important;
          padding: 0.5rem 1rem;
          font-size: 0.9rem;
          transition: all var(--transition-speed) ease;
        }
        
        .sidenav-subitem:hover {
          background-color: var(--sidebar-hover-bg);
        }
        
        .sidenav-subitem.active {
          background-color: blue;
            border-radius: 15px;
        }
        
        .main-content {
          height: 100vh;
          overflow-y: auto;
          padding-left:8px;
          transition: margin-left var(--transition-speed) ease;
        }
        
        @media (max-width: 768px) {
          .sidebar {
            position: fixed;
            z-index: 1000;
          }
          
          .sidebar-collapsed {
            transform: translateX(-100%);
            width: 0;
          }
          
          .main-content {
            margin-left: 0 !important;
          }
        }
      `}</style>
        </div>
    )
}