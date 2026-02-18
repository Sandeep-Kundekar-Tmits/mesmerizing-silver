import React, { useEffect, useRef, useState } from 'react';
import { Collapse, Nav, NavItem, NavLink } from 'reactstrap';
import "./subnavbar.css"
import { FaChevronDown, FaChevronUp } from 'react-icons/fa6';
import { FaChevronLeft } from "react-icons/fa";
import { useRouter } from "next/navigation"

const sidebarData = [
  {
    category: "Home",
    subCategories: []
  },
  {
    category: "Your Orders",
    subCategories: []
  },
  {
    category: "Pure Collection",
    subCategories: ["Earrings", "Necklace", "Finger Rings", "Clutches", "Challa"]
  },
  {
    category: "Designer Collection",
    subCategories: ["Earrings", "Necklace", "Finger Rings", "Clutches", "Challa"]
  },
  {
    category: "Dual Tone Collection",
    subCategories: ["Earrings", "Necklace", "Finger Rings", "Clutches", "Challa"]
  },
  {
    category: "Gold Plated Collection",
    subCategories: ["Earrings", "Necklace", "Finger Rings", "Clutches", "Challa"]
  },
  {
    category: "Western Collection",
    subCategories: ["Earrings", "Necklace", "Finger Rings", "Clutches", "Challa"]
  }
];

const SidBar = ({ isShow, setIsShow }) => {

  const navigate = useRouter()

  const elementRef = useRef();


  const handleOutsideClick = (event) => {
    if (elementRef.current && !elementRef.current.contains(event.target)) {
      setIsShow(false)
    }
  };

  useEffect(() => {
    // Add event listener when component mounts
    document.addEventListener('mousedown', handleOutsideClick);

    // Clean up event listener when component unmounts
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []); // Empty dependency array means this runs once on mount
  const [openCategories, setOpenCategories] = useState({});

  const toggleCategory = (category) => {
    setOpenCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };



  return (

    <div className={`sidebar ${isShow ? "subnavbar" : "subnavbarHide"}  shadow`} ref={elementRef} >
      <div className='d-flex align-items-center' onClick={() => {
        setIsShow(false)
      }} >
        <FaChevronLeft style={{ width: "22px", height: "22px" }} />
        <h4 className='mt-3 fw-bold' style={{ marginLeft: "12px" }} >BACK</h4>
      </div>
      <Nav vertical className='border-top mt-4'>
        {sidebarData.map((item, index) => (
          <NavItem key={index} >
            <NavLink
              className='d-flex justify-content-between text-black mt-2 item'

              style={{ cursor: 'pointer', fontWeight: 'bold', fontSize: "16px", lineHeight: "24px", }}
            >
              <div className='item' onClick={() => {
                let category = item.category.toLocaleLowerCase().split(" ").join("-")
                if (item.category == "Home") {

                  navigate.push(`/`)
                  setIsShow(false)
                }
                else if(item.category==="Your Orders")
                {
                  navigate.push(`/manage-orders`)
                  setIsShow(false)
                }
                else {
                  navigate.push(`/collections/${category}`)
                  setIsShow(false)
                }

              }}>
                {item.category}
              </div>
              {
                item.subCategories.length >= 1 && <div className=''>
                  {
                    openCategories[item.category] ? <FaChevronDown onClick={() => toggleCategory(item.category)} /> :
                      <FaChevronUp onClick={() => toggleCategory(item.category)} />
                  }

                </div>
              }
            </NavLink>
            <Collapse className='bg-light' isOpen={openCategories[item.category]}>
              <Nav vertical style={{ marginLeft: '15px' }}>
                {item.subCategories.map((subItem, subIndex) => (
                  <NavLink
                    key={subIndex}
                    className="sub-link  text-black item"
                    style={{ padding: '5px 10px', cursor: 'pointer', fontSize: "15px" }}
                    onClick={() => {
                      let category = item.category.toLocaleLowerCase().split(" ").join("-")
                      let newItms = subItem.toLocaleLowerCase().split(" ").join("-")
                      navigate.push(`/collections/${category}/${newItms}`)
                      setIsShow(false)
                    }}
                  >
                    {subItem}
                  </NavLink>
                ))}
              </Nav>
            </Collapse>
          </NavItem>
        ))}
      </Nav>
    </div>
  );
};

export default SidBar;