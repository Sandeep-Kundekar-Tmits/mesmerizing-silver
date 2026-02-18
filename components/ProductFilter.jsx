import React, { useEffect, useState } from 'react';
import {
  Container,
  Row,
  Col,
  Badge,
  InputGroup,
  Input,
  Button,
  Progress
} from 'reactstrap';
import { BsGrid3X3GapFill } from "react-icons/bs";
import { FaList } from "react-icons/fa6";
import { FiArrowUp, FiFilter, FiLayers, FiSearch, FiSliders, FiX } from 'react-icons/fi';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export const ProductFilter = ({
  OnSelectLayout,
  layoutType,
  onSortChange,
  onFilterOpen,
}) => {

  const [TotalfilterCount, setTotalFilterCount] = useState({})
  // Get query/search params (returns a URLSearchParams object)
  const searchParams = useSearchParams();
  useEffect(() => {
    const allQueryParams = Object.fromEntries(searchParams.entries());
    let filterObj = {};
    let filterCount = 0;

    Object.entries(allQueryParams).forEach(([key, value]) => {
      if (value.includes(",")) {
        const values = value.split(",").filter(item => item.trim() !== "");
        filterObj[key] = values;
        filterCount += values.length;
      } else {
        filterObj[key] = value;
        filterCount += 1;
      }
    });
    setTotalFilterCount(filterCount);
  }, [searchParams]);

  return (
    <Container fluid className='mt-2 shadow-sm rounded-3 overflow-hidden'>
      <Row className="bg-white p-2 d-flex justify-content-between">
        <Col xs={12} md={4} className="mb-3 mb-md-0">
          <div className="d-flex align-items-center">
            <div className="btn-group layout-toggle" role="group">
              <Button
                color={layoutType === "grid" ? "danger" : "light"}
                className={`layout-btn rounded ${layoutType === "grid" ? 'active' : ''}`}
                onClick={() => OnSelectLayout("grid")}
              >
                <BsGrid3X3GapFill className="me-1" />
                Grid
              </Button>
              <Button
                color={layoutType === "list" ? "danger" : "light"}
                className={`layout-btn rounded ${layoutType === "list" ? 'active' : ''}`}
                onClick={() => OnSelectLayout("list")}
              >
                <FaList className="me-1" />
                List
              </Button>
            </div>
          </div>
        </Col>

        <Col sm={6} xs={12} md={4} className="border-end px-3">
          <div className="d-flex align-items-center ">
            <FiArrowUp className="me-2 text-muted" />
            <Input type="select" className="border p-2" onChange={onSortChange}>
              <option>Sort by</option>
              <option value="HighToLow">Price: High to Low</option>
              <option value="LowToHigh">Price: Low to High</option>
            </Input>
          </div>
        </Col>

        <Col sm={12} md={4} className="mt-3 mt-md-0">
          <div className="d-flex align-items-center justify-content-end position-relative">
            {
              TotalfilterCount >= 1 &&
              <span
                className="badge rounded-circle position-absolute bg-danger d-flex align-items-center justify-content-center"
                style={{
                  marginTop: "-30px",
                  right: "90px",
                  width: "22px",
                  height: "22px",
                  fontSize: "12px"
                }}
              >
                {TotalfilterCount}
              </span>
            }
            <Button color="light" onClick={onFilterOpen} className='rounded-2 border-0'>
              <FiFilter className="me-1" />
              Filters
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};