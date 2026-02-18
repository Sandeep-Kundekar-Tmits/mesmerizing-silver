import React, { useEffect, useState } from 'react';
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Badge,
  Table,
  Row,
  Col,
  Progress,
  Card,
  CardBody,
  CardHeader,
  Spinner
} from 'reactstrap';
import {
  FiPercent,
  FiDollarSign,
  FiCalendar,
  FiUser,
  FiTruck,
  FiTag,
  FiShoppingBag,
  FiGlobe,
  FiEdit2,
  FiX
} from 'react-icons/fi';
import { useGetApiCall } from '@/hooks/useGetApi';
import { ADMIN_GET_ALL_CATEGORIES, ADMIN_GET_PRODUCTS, ADMIN_GET_SPECIFIC_COUPON_CODE } from '@/constant';
import ProductCardSkeleton from '../skeletons/ProductCardSkeleton';
import { MdCurrencyRupee } from 'react-icons/md';

const CouponDetailsModal = ({ id, isOpen, toggle }) => {
  const [coupon, setCoupon] = useState({});
  const [Categories, setCategories] = useState([])
  const [Products, setProducts] = useState([])
  //  defining the get particular coupon code api
  const { apifunc: GetSpecificCoupon, data: CouponCode, loading: CouponsCodesLoading } = useGetApiCall(true);
  // defining   the category api
  const { apifunc: GetAllCategories, data: AllCategorires } = useGetApiCall(true)
  // defining the get all products api
  const { apifunc: GetAllProducts, data: AllProducts } = useGetApiCall(true)


  useEffect(() => {
    if (coupon?.applicable_categories?.length > 0) {
      // calling the get all Categories api
      GetAllCategories(ADMIN_GET_ALL_CATEGORIES)
    }

    if (coupon.applicable_products?.length > 0) {
      // calling the get all Product api
      GetAllProducts(ADMIN_GET_PRODUCTS)
    }
  }, [coupon])

  useEffect(() => {
    if (AllCategorires) {
      let SelectedCategories = AllCategorires.filter((ele) => {
        return coupon?.applicable_categories?.includes(ele?.id)
      })
      setCategories(SelectedCategories)
    }

    if (AllProducts) {
      let SelectedProducts = AllProducts.filter((ele) => {
        return coupon?.applicable_products?.includes(ele?.id)
      })
      setProducts(SelectedProducts)
    }


  }, [AllCategorires, AllProducts])
  useEffect(() => {
    // calling the get particular coupon code api
    GetSpecificCoupon(`${ADMIN_GET_SPECIFIC_COUPON_CODE}${id}`);
  }, [id]);

  useEffect(() => {
    if (CouponCode) {
      setCoupon(CouponCode);
    }
  }, [CouponCode]);

  const formatDate = (dateString) => {
    const options = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getDiscountTypeIcon = () => {
    return coupon.discount_type === 'percentage' ?
      <FiPercent className="mr-2" size={16} /> :
      <MdCurrencyRupee  className="mr-2" size={16} />;
  };

  const getStatusBadge = () => (
    <Badge
      color={coupon.is_active ? 'success' : 'light'}
      pill
      className={`d-inline-flex align-items-center py-1 px-3 ${!coupon.is_active ? 'text-secondary border' : ''}`}
    >
      <span className={`dot mr-2 bg-${coupon.is_active ? 'success' : 'secondary'}`}></span>
      {coupon.is_active ? 'Active' : 'Inactive'}
    </Badge>
  );

  return (
    <Modal isOpen={isOpen} toggle={toggle} size="lg" className="coupon-modal" centered>
      {
        CouponsCodesLoading ? <div >
          <h3 className="mb-1 font-weight-semi-bold ms-2 mb-2 border-bottom py-2">Coupon Details</h3>
          <div className='d-flex h-100  justify-content-center align-items-center' style={{ minHeight: "40vh" }}>
            <Spinner style={{ width: '3rem', height: '3rem' }}>
              Loading...
            </Spinner>
          </div>
        </div> : <>
          <ModalHeader toggle={toggle} className="border-bottom pb-3">


            <div className="d-flex align-items-center justify-content-between w-100">
              <div>
                <h3 className="mb-1 font-weight-semi-bold">Coupon Details</h3>
                <div className="d-flex align-items-center mt-2">
                  <Badge color="primary" pill className="text-uppercase font-weight-semi-bold py-1 px-3">
                    {coupon.code}
                  </Badge>
                  <div className="ml-3">
                    {getStatusBadge()}
                  </div>
                </div>
              </div>

            </div>
          </ModalHeader>

          <ModalBody className="pt-0">
            <Row className="mb-4">
              <Col md={6}>
                <Card className="h-100 border-0 shadow-xs">
                  <CardHeader className="bg-transparent border-bottom px-4 py-3">
                    <h6 className="mb-0 d-flex align-items-center font-weight-semi-bold">
                      <FiTag className="mr-2 text-primary" size={16} />
                      Discount Information
                    </h6>
                  </CardHeader>
                  <CardBody className="px-4 py-3">
                    <Table borderless className="mb-0">
                      <tbody>
                        <tr>
                          <td width="40%" className="text-muted pl-0 py-2">Discount Type</td>
                          <td className="font-weight-semi-bold py-2 d-flex align-items-center">
                            {getDiscountTypeIcon()}
                            {coupon.discount_type === 'percentage' ? 'Percentage' : 'Fixed Amount'}
                            {coupon.discount_type === 'percentage' && (
                              <span className="ml-2 text-muted">({coupon.discount_value}%)</span>
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td className="text-muted pl-0 py-2">Discount Value</td>
                          <td className="font-weight-semi-bold py-2">
                            {coupon.discount_type === 'percentage' ? `${coupon.discount_value}%` : `₹${coupon.discount_value}`}
                          </td>
                        </tr>
                        <tr>
                          <td className="text-muted pl-0 py-2">Minimum Purchase</td>
                          <td className="font-weight-semi-bold py-2">₹ {coupon.min_purchase || '0'}</td>
                        </tr>
                        <tr>
                          <td className="text-muted pl-0 py-2">Max Discount</td>
                          <td className="font-weight-semi-bold py-2">₹ {coupon.max_discount || 'No limit'}</td>
                        </tr>
                        {coupon.max_discount_note && (
                          <tr>
                            <td className="text-muted pl-0 py-2">Note</td>
                            <td className="text-muted small py-2">{coupon.max_discount_note}</td>
                          </tr>
                        )}
                      </tbody>
                    </Table>
                  </CardBody>
                </Card>
              </Col>

              <Col md={6}>
                <Card className="h-100 border-0 shadow-xs">
                  <CardHeader className="bg-transparent border-bottom px-4 py-3">
                    <h6 className="mb-0 d-flex align-items-center font-weight-semi-bold">
                      <FiCalendar className="mr-2 text-primary" size={16} />
                      Validity & Usage
                    </h6>
                  </CardHeader>
                  <CardBody className="px-4 py-3">
                    <Table borderless className="mb-0">
                      <tbody>
                        <tr>
                          <td width="40%" className="text-muted pl-0 py-2">Valid From</td>
                          <td className="font-weight-semi-bold py-2">{formatDate(coupon.valid_from)}</td>
                        </tr>
                        <tr>
                          <td className="text-muted pl-0 py-2">Valid To</td>
                          <td className="font-weight-semi-bold py-2">{formatDate(coupon.valid_to)}</td>
                        </tr>
                        <tr>
                          <td className="text-muted pl-0 py-2">Usage Limit</td>
                          <td className="py-2">
                            <div className="d-flex justify-content-between mb-1">
                              <span className="font-weight-semi-bold">
                                {coupon.usage_count || 0} of {coupon.usage_limit || '∞'}
                              </span>
                              {coupon.usage_limit && (
                                <span className="text-muted">
                                  {Math.round(((coupon.usage_count || 0) / coupon.usage_limit) * 100)}%
                                </span>
                              )}
                            </div>
                            {coupon.usage_limit && (
                              <Progress
                                value={((coupon.usage_count || 0) / coupon.usage_limit) * 100}
                                color={coupon.usage_count >= coupon.usage_limit ? 'danger' : 'success'}
                                className="progress-xs"
                              />
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td className="text-muted pl-0 py-2">Restrictions</td>
                          <td className="py-2">
                            <div className="d-flex flex-wrap gap-2">
                              {coupon.only_new_user && (
                                <Badge color="light" className="text-dark border d-flex align-items-center py-1 px-2">
                                  <FiUser size={14} className="mr-1" /> New Users Only
                                </Badge>
                              )}
                              {coupon.free_shipping && (
                                <Badge color="light" className="text-dark border d-flex align-items-center py-1 px-2">
                                  <FiTruck size={14} className="mr-1" /> Free Shipping
                                </Badge>
                              )}
                              {!coupon.only_new_user && !coupon.free_shipping && (
                                <span className="text-muted small">No restrictions</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </Table>
                  </CardBody>
                </Card>
              </Col>
            </Row>

            <Card className="border-0 shadow-xs">
              <CardHeader className="bg-transparent border-bottom px-4 py-3">
                <h6 className="mb-0 d-flex align-items-center font-weight-semi-bold">
                  <FiShoppingBag className="mr-2 text-primary" size={16} />
                  Applicability
                </h6>
              </CardHeader>
              <CardBody className="px-4 py-3">
                <Row>
                  <Col md={4}>
                    <div className="ps-3 border-start border-primary">
                      <h6 className="text-muted text-uppercase small mb-3 d-flex align-items-center">
                        <FiShoppingBag className="mr-2" size={14} /> Categories
                      </h6>
                      {Categories?.length > 0 ? (
                        <div className="d-flex flex-wrap gap-2">
                          {Categories?.map(cat => (
                            <Badge key={cat?.id} color="light" className="text-dark border py-1 px-2">
                              {cat?.name}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted small mb-0">All categories</p>
                      )}
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="ps-3 border-start border-success">
                      <h6 className="text-muted text-uppercase small mb-3 d-flex align-items-center">
                        <FiTag className="mr-2" size={14} /> Products
                      </h6>
                      {Products.length > 0 ? (
                        <div className="d-flex flex-wrap gap-2">
                          {Products?.map(prod => (
                            <Badge key={prod} color="light" className="text-dark border py-1 px-2">
                              {prod?.name}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted small mb-0">All products</p>
                      )}
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="ps-3 border-start border-info">
                      <h6 className="text-muted text-uppercase small mb-3 d-flex align-items-center">
                        <FiGlobe className="mr-2" size={14} /> Countries
                      </h6>
                      {coupon?.applicable_countries?.length > 0 ? (
                        <div className="d-flex flex-wrap gap-2">
                          {coupon?.applicable_countries?.map(country => (
                            <Badge key={country} color="light" className="text-dark border py-1 px-2">
                              {country}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted small mb-0">All countries</p>
                      )}
                    </div>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </ModalBody>
        </>
      }


      <ModalFooter className="border-top px-4 py-3">
        <Button color="primary" onClick={toggle} className="px-4 border rounded-2">
          Close
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default CouponDetailsModal;