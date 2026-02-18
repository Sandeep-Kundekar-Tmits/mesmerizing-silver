import { ADMIN_GET_PRODUCTS, BASE_URL } from '@/constant';
import { useGetApiCall } from '@/hooks/useGetApi';
import React, { useEffect, useMemo, useState } from 'react';
import { FaImage } from 'react-icons/fa6';
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Table,
  Badge,
  Row,
  Col,
  Card,
  CardHeader,
  CardBody,
  UncontrolledTooltip,
  Spinner
} from 'reactstrap';

const ProductViewModal = ({ toggle, productId }) => {
  // ADMIN_GET_PRODUCTS
  // defining the api call
  const { apifunc: GetProducts, data: Product, loading: ProductLoading } = useGetApiCall(true)
  const [ProductInfo, setProductInfo] = useState({})
  useEffect(() => {
    // calling the get product api
    GetProducts(`${ADMIN_GET_PRODUCTS}${productId}`)
  }, [])

  useEffect(() => {
    if (Product) {
      setProductInfo(Product)
    }
  }, [Product])
  // Check if product.images exists and is an array
  const hasImages = useMemo(() => {
    return ProductInfo?.images && Array.isArray(ProductInfo?.images) && ProductInfo?.images?.length > 0;
  }, [ProductInfo])


  const imageCount = useMemo(() => {
    return hasImages ? ProductInfo?.product_images?.length : 0;
  }, [hasImages])

  // Calculate discounts
  const saleDiscount = useMemo(() => {
    return ProductInfo.mrp > 0 ? Math.round(((ProductInfo.mrp - ProductInfo.sale_price) / ProductInfo.mrp) * 100) : 0;
  }, [Product])
  const dealDiscount = useMemo(() => {
    return ProductInfo.mrp > 0 ? Math.round(((ProductInfo.mrp - ProductInfo.deal_price) / ProductInfo.mrp) * 100) : 0;
  }, [ProductInfo])



  return (
    <Modal isOpen={true} toggle={toggle} size="xl" className="modal-dialog-centered modal-product-view">
      <ModalHeader toggle={toggle} className="bg-white border-bottom">
        {
          ProductLoading ? <div className='d-flex h-100 w-100 justify-content-center align-items-center'>
            <Spinner style={{ width: '3rem', height: '3rem' }}>
              Loading...
            </Spinner>
          </div>
            :
            <div className="d-flex align-items-center justify-content-between w-100">
              <div>
                <h3 className="mb-0 font-weight-bold text-dark">{ProductInfo?.name}</h3>
                <div className="d-flex align-items-center mt-2">
                  <small className="text-muted mr-3">SKU: {ProductInfo?.sku}</small>
                  {ProductInfo?.is_best_featured && (
                    <Badge color="warning" pill className="px-3 py-1 ms-2">
                      Best Featured
                    </Badge>
                  )}
                  {ProductInfo?.is_category_featured && (
                    <Badge color="info" pill className="px-3 py-1 ms-2">
                      Category Featured
                    </Badge>
                  )}
                </div>
              </div>
              <div>
                <Badge color={ProductInfo?.for_gender === 'Male' ? 'primary' : 'pink'} pill>
                  {ProductInfo?.for_gender}
                </Badge>
              </div>
            </div>
        }

      </ModalHeader>
      <ModalBody className="p-0 overflow-auto" style={{ maxHeight: "70vh" }}>
        {

          ProductLoading ?
            <div className='d-flex h-100 w-100 justify-content-center align-items-center'>
              <Spinner style={{ width: '3rem', height: '3rem' }}>
                Loading...
              </Spinner>
            </div>
            : <Row className="m-0">
              <Col md={12} className="p-4">
                {/* Product Summary Row */}
                <Row className="mb-4">
                  <Col md={4}>
                    <Card className="mb-4 border-0 shadow-sm h-100">
                      <CardHeader className="bg-white border-bottom-0 pb-3">
                        <h4 className="mb-0 font-weight-bold text-primary">Product Status</h4>
                      </CardHeader>
                      <CardBody className="pt-0">
                        <Table borderless className="mb-0">
                          <tbody>
                            <tr>
                              <th width="40%" className="text-muted">Status:</th>
                              <td>
                                {ProductInfo?.is_active ? (
                                  <Badge color="success" pill className="px-3 py-1">Active</Badge>
                                ) : (
                                  <Badge color="secondary" pill className="px-3 py-1">Inactive</Badge>
                                )}
                              </td>
                            </tr>
                            <tr>
                              <th className="text-muted">Availability:</th>
                              <td>
                                {ProductInfo?.in_stock ? (
                                  <Badge color="success" pill className="px-3 py-1">In Stock</Badge>
                                ) : (
                                  <Badge color="danger" pill className="px-3 py-1">Out of Stock</Badge>
                                )}
                              </td>
                            </tr>
                            <tr>
                              <th className="text-muted">Free Shipping:</th>
                              <td>
                                {ProductInfo?.free_shipping ? (
                                  <Badge color="info" pill className="px-3 py-1">Yes</Badge>
                                ) : (
                                  <Badge color="secondary" pill className="px-3 py-1">No</Badge>
                                )}
                              </td>
                            </tr>
                            <tr>
                              <th className="text-muted">Max Qty:</th>
                              <td className="font-weight-medium">{ProductInfo?.max_purchase_qty}</td>
                            </tr>
                            <tr>
                              <th className="text-muted">Sales Count:</th>
                              <td className="font-weight-medium">{ProductInfo?.sales_count}</td>
                            </tr>
                          </tbody>
                        </Table>
                      </CardBody>
                    </Card>
                  </Col>

                  <Col md={4}>
                    <Card className="mb-4 border-0 shadow-sm h-100">
                      <CardHeader className="bg-white border-bottom-0 pb-3">
                        <h4 className="mb-0 font-weight-bold text-primary">Specifications</h4>
                      </CardHeader>
                      <CardBody className="pt-0">
                        <Table borderless className="mb-0">
                          <tbody>
                            <tr>
                              <th width="40%" className="text-muted">Style:</th>
                              <td className="font-weight-medium">{ProductInfo?.style || '-'}</td>
                            </tr>
                            <tr>
                              <th className="text-muted">Material:</th>
                              <td className="font-weight-medium">{ProductInfo?.material || '-'}</td>
                            </tr>
                            <tr>
                              <th className="text-muted">Stone Details:</th>
                              <td className="font-weight-medium">{ProductInfo?.stone_details || '-'}</td>
                            </tr>
                            <tr>
                              <th className="text-muted">Weight:</th>
                              <td className="font-weight-medium">
                                {ProductInfo?.weight ? `${ProductInfo?.weight} ${ProductInfo?.weight_unit}` : '-'}
                              </td>
                            </tr>
                            <tr>
                              <th className="text-muted">Dimensions:</th>
                              <td className="font-weight-medium">
                                {ProductInfo?.dimen_length ?
                                  `${ProductInfo?.dimen_length}${ProductInfo?.dimen_length_unit} × ${ProductInfo?.dimen_width}${ProductInfo?.dimen_width_unit}`
                                  : '-'}
                              </td>
                            </tr>
                          </tbody>
                        </Table>
                      </CardBody>
                    </Card>
                  </Col>

                  <Col md={4}>
                    <Card className="mb-4 border-0 shadow-sm h-100">
                      <CardHeader className="bg-white border-bottom-0 pb-3">
                        <h4 className="mb-0 font-weight-bold text-primary">Dates & Metadata</h4>
                      </CardHeader>
                      <CardBody className="pt-0">
                        <Table borderless className="mb-0">
                          <tbody>
                            <tr>
                              <th width="40%" className="text-muted">Created:</th>
                              <td className="font-weight-medium">
                                {new Date(ProductInfo?.created_at).toLocaleDateString()}
                              </td>
                            </tr>
                            <tr>
                              <th className="text-muted">Last Updated:</th>
                              <td className="font-weight-medium">
                                {new Date(ProductInfo?.updated_at).toLocaleDateString()}
                              </td>
                            </tr>
                            <tr>
                              <th className="text-muted">Priority:</th>
                              <td className="font-weight-medium">
                                {ProductInfo?.priority || 'Not set'}
                              </td>
                            </tr>
                            <tr>
                              <th className="text-muted">Has Attributes:</th>
                              <td className="font-weight-medium">
                                {ProductInfo?.has_attributes ? 'Yes' : 'No'}
                              </td>
                            </tr>
                            <tr>
                              <th className="text-muted">Meta Title:</th>
                              <td className="font-weight-medium text-truncate" style={{ maxWidth: '150px' }} id="metaTitle">
                                {ProductInfo?.meta_title || 'Not set'}
                                {ProductInfo?.meta_title && (
                                  <UncontrolledTooltip placement="top" target="metaTitle">
                                    {ProductInfo?.meta_title}
                                  </UncontrolledTooltip>
                                )}
                              </td>
                            </tr>
                          </tbody>
                        </Table>
                      </CardBody>
                    </Card>
                  </Col>
                </Row>

                {/* Pricing Section */}
                <Card className="mb-4 border-0 shadow-sm">
                  <CardHeader className="bg-white border-bottom-0 pb-3 d-flex justify-content-between align-items-center">
                    <h4 className="mb-0 font-weight-bold text-primary">Pricing</h4>
                    <div className="d-flex align-items-center">
                      <span className="mr-2 text-muted">MRP Discount:</span>
                      <Badge color="danger" pill className="px-3 py-1">
                        {ProductInfo?.mpr_discount}%
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardBody className="pt-0">
                    <Table hover className="mb-0">
                      <thead className="bg-light">
                        <tr>
                          <th>Price Type</th>
                          <th className="text-right">Amount (₹)</th>
                          <th className="text-right">Discount</th>
                          <th className="text-right">You Save</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>MRP</td>
                          <td className="text-right font-weight-medium">₹{ProductInfo?.mrp}</td>
                          <td className="text-right">-</td>
                          <td className="text-right">-</td>
                        </tr>
                        <tr>
                          <td>Sale Price</td>
                          <td className="text-right font-weight-medium">₹{ProductInfo?.sale_price}</td>
                          <td className="text-right">
                            {saleDiscount}%
                          </td>
                          <td className="text-right text-success">
                            ₹{(ProductInfo?.mrp - ProductInfo?.sale_price).toFixed(2)}
                          </td>
                        </tr>
                        <tr className="bg-success-light">
                          <td className="font-weight-bold">Deal Price</td>
                          <td className="text-right font-weight-bold">₹{ProductInfo?.deal_price}</td>
                          <td className="text-right font-weight-bold">
                            {dealDiscount}%
                          </td>
                          <td className="text-right font-weight-bold text-success">
                            ₹{(ProductInfo?.mrp - ProductInfo?.deal_price).toFixed(2)}
                          </td>
                        </tr>
                      </tbody>
                    </Table>
                  </CardBody>
                </Card>

                {/* Images Section */}
                <Card className="mb-4 border-0 shadow-sm">
                  <CardHeader className="bg-white border-bottom-0 pb-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <h4 className="mb-0 font-weight-bold text-primary">Product Images</h4>
                      <Badge color="info" pill>
                        {imageCount} {imageCount === 1 ? 'Image' : 'Images'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardBody className="pt-0">
                    {hasImages ? (
                      <div className="d-flex flex-wrap gap-3">
                        {ProductInfo?.images?.map((img, index) => (
                          <div key={index} className="border rounded overflow-hidden" style={{ width: '150px', height: '150px' }}>
                            <img
                              src={typeof img?.image === "string" ? `${BASE_URL}/${img?.image}` : img?.image}
                              alt={`Product ${index + 1}`}
                              className="img-fluid h-100 w-100"
                              style={{ objectFit: 'cover' }}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-4 bg-light rounded">
                        <FaImage />
                        <p className="text-muted mb-0">No images available for this product</p>
                      </div>
                    )}
                  </CardBody>
                </Card>

                {/* Description Section */}
                <Card className="mb-4 border-0 shadow-sm">
                  <CardHeader className="bg-white border-bottom-0 pb-3">
                    <h4 className="mb-0 font-weight-bold text-primary">Description</h4>
                  </CardHeader>
                  <CardBody className="pt-0">
                    {ProductInfo?.description ? (
                      <div className="text-muted" style={{ whiteSpace: 'pre-line' }}>
                        {ProductInfo?.description}
                      </div>
                    ) : (
                      <p className="text-muted font-italic">No description provided</p>
                    )}
                  </CardBody>
                </Card>

                {/* Highlights Section */}
                {ProductInfo?.highlight && (
                  <Card className="mb-4 border-0 shadow-sm">
                    <CardHeader className="bg-white border-bottom-0 pb-3">
                      <h4 className="mb-0 font-weight-bold text-primary">Key Highlights</h4>
                    </CardHeader>
                    <CardBody className="pt-0">
                      <ul className="pl-3 mb-0">
                        {ProductInfo?.highlight.split('\n').filter(item => item.trim()).map((item, index) => (
                          <li key={index} className="mb-2 text-muted">{item}</li>
                        ))}
                      </ul>
                    </CardBody>
                  </Card>
                )}

                {/* Additional Sections */}
                <Row>
                  {ProductInfo?.care_instructions && (
                    <Col md={6}>
                      <Card className="mb-4 border-0 shadow-sm h-100">
                        <CardHeader className="bg-white border-bottom-0 pb-3">
                          <h4 className="mb-0 font-weight-bold text-primary">Care Instructions</h4>
                        </CardHeader>
                        <CardBody className="pt-0">
                          <ul className="pl-3 mb-0">
                            {ProductInfo?.care_instructions.split('\n').filter(item => item.trim()).map((item, index) => (
                              <li key={index} className="mb-2 text-muted">{item}</li>
                            ))}
                          </ul>
                        </CardBody>
                      </Card>
                    </Col>
                  )}

                  {ProductInfo?.certification_info && (
                    <Col md={6}>
                      <Card className="mb-4 border-0 shadow-sm h-100">
                        <CardHeader className="bg-white border-bottom-0 pb-3">
                          <h4 className="mb-0 font-weight-bold text-primary">Certification</h4>
                        </CardHeader>
                        <CardBody className="pt-0">
                          <p className="text-muted mb-0" style={{ whiteSpace: 'pre-line' }}>
                            {ProductInfo?.certification_info}
                          </p>
                        </CardBody>
                      </Card>
                    </Col>
                  )}
                </Row>

                {/* Keywords Section */}
                {ProductInfo?.keywords && (
                  <Card className="border-0 shadow-sm">
                    <CardHeader className="bg-white border-bottom-0 pb-3">
                      <h4 className="mb-0 font-weight-bold text-primary">Keywords & Tags</h4>
                    </CardHeader>
                    <CardBody className="pt-0">
                      <div className="mb-3">
                        <h6 className="text-muted mb-2">Product Keywords:</h6>
                        <div className="d-flex flex-wrap gap-2">
                          {ProductInfo?.keywords.split(',').map((keyword, index) => (
                            <Badge key={index} color="light" className="px-3 py-1 text-primary border">
                              {keyword.trim()}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {ProductInfo?.tags && ProductInfo?.tags?.length > 0 && (
                        <div>
                          <h6 className="text-muted mb-2">Associated Tags:</h6>
                          <div className="d-flex flex-wrap gap-2">
                            {ProductInfo?.tags.map((tag, index) => (
                              <Badge key={index} color="info" className="px-3 py-1">
                                Tag ID: {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {ProductInfo?.age && ProductInfo?.age?.length > 0 && (
                        <div className="mt-3">
                          <h6 className="text-muted mb-2">Target Age Group:</h6>
                          <div className="d-flex flex-wrap gap-2">
                            {ProductInfo?.age.map((age, index) => (
                              <Badge key={index} color="secondary" className="px-3 py-1">
                                {age}+ years
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardBody>
                  </Card>
                )}
              </Col>
            </Row>
        }

      </ModalBody>
      <ModalFooter className="bg-white border-top d-flex justify-content-between">
        <div>
          <Badge color="light" className="text-muted border mr-2">
            Created: {new Date(ProductInfo?.created_at).toLocaleString()}
          </Badge>
          <Badge color="light" className="text-muted border">
            Updated: {new Date(ProductInfo?.updated_at).toLocaleString()}
          </Badge>
        </div>
        <Button color="secondary" onClick={toggle} className="px-4 rounded">
          Close
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default ProductViewModal;