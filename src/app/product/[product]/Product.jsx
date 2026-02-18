import {
    Container,
    Row,
    Col,
    CardBody,
    CardTitle
} from 'reactstrap';
import TabProvider from '../../../../components/TabProvider';
import ProductCard from '../../../../components/Card/ProductCard';
import { FiShare2 } from 'react-icons/fi';
import { BASE_URL } from '@/constant';
import ProductHighlight from '../../../../components/Cart/ProductHighlight';
import defaultImg from "../../../../public/default.jpg"
import ProductImageGallery from '../../../../components/Cart/ProductImageGallery';
import ProductPurchaseControls from '../../../../components/Cart/ProductPurchaseControls';
import RelatedProducts from '../../../../components/Cart/RelatedProducts';
export default function Product({ product }) {
    const discountPercent = Math.round(((parseInt(product?.mrp - product?.sale_price)) / product?.sale_price) * 100);
    const tabData = [
        {
            id: '1',
            title: 'DESCRIPTION',
            content: product?.description || 'No description available'
        },
        {
            id: '2',
            title: 'DETAILS',
            content: (
                <div className="mt-0">
                    {product?.material && <p className='mb-0 text-black'><strong>Material:</strong> {product?.material}</p>}
                    {product?.weight && <p className='mb-0 text-black'><strong>Weight:</strong> {product?.weight} {product?.weight_unit}</p>}
                    {product?.dimensions && <p className='mb-0 text-black'><strong>Dimensions:</strong> {product?.dimensions}</p>}
                    {product?.free_shipping !== undefined && (
                        <p className='mb-0 text-black'><strong>Shipping:</strong> {product?.free_shipping ? 'Free Shipping' : 'Shipping charges apply'}</p>
                    )}
                    {product?.stone_details && <p className='mb-0 text-black'><strong>Stone Details:</strong> {product?.stone_details}</p>}
                    {product?.care_instructions && <p className='mb-0 text-black'><strong>Care Instructions:</strong> {product?.care_instructions}</p>}
                    {product?.certification_info && <p className='mb-0 text-black'><strong>Certification:</strong> {product?.certification_info}</p>}
                </div>
            )
        },
    ];

    return (
        <Container fluid className="my-2 py-2 ">
            <Row>
                <Col lg="5" className="mb-4 position-relative border-0">
                    <ProductImageGallery product={product} />
                </Col>
                <Col lg="7">
                    <CardBody className="px-0 px-lg-4">
                        <div className="d-flex justify-content-between align-items-start">
                            <div>
                                <CardTitle tag="h1" style={{fontSize:"30px",textTransform:"initial"}} className="font-weight-bold lh-sm">{product?.name}</CardTitle>
                                <div className="">
                                    <div className='d-flex'>
                                        <p className="text-muted mb-0">SKU: {product?.sku}</p>
                                        {product?.in_stock && (
                                            <small className="text-success bg-success rounded-3  ms-2 badge text-white">
                                                In Stock
                                            </small>
                                        )}
                                    </div>
                                    {product?.product_category && product?.product_category.length > 0 && (
                                        <p className="text-muted mt-0 mb-0">
                                            {product?.product_category[0]?.category.name} / {product?.product_category[0]?.sub_category.name}
                                        </p>
                                    )}
                                </div>
                            </div>
                            {/* <div className="d-flex mt-0 pt-0">
                                <button className="btn btn-link text-dark p-1">
                                    <FiShare2 size={20} />
                                </button>
                            </div> */}
                        </div>

                        <div className="mb-0 mt-2">
                            <div className="d-flex align-items-center">
                                <h3 className="text-danger font-weight-bold mb-0">₹{product?.sale_price.toFixed(2)}</h3>
                                <del className="text-muted ms-2 me-2">₹{parseInt(product?.mrp)?.toFixed(2)}</del>
                                {discountPercent > 0 && (
                                    <span className="badge bg-danger ml-2">{discountPercent}% OFF</span>
                                )}
                            </div>
                        </div>

                        {product?.highlight && (
                            <ProductHighlight highlight={product?.highlight} />
                        )}

                        {/* product purchase controll with quantity controll */}
                        <ProductPurchaseControls product={product} />
                    </CardBody>
                </Col>
            </Row>

            <div className="my-2">
                <TabProvider tabs={tabData} />
            </div>

            {product?.related_products && product?.related_products?.length > 0 && (
                <div className="  border-top mt-5 w-100">
                    <h3 className="font-weight-bold mb-2 mt-4 text-black text-decoration-none text-capitalize text-lowercase">
                        you may also like
                    </h3>
                    <RelatedProducts product={product} />
                </div>
            )}
        </Container>
    );
}