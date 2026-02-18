import React, { useEffect, useMemo, useState } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter, Input, Card, CardBody, CardTitle, Button, Row, Col, Spinner } from 'reactstrap';
import { InputGroup, InputGroupText } from 'reactstrap';
import { FaSearch } from 'react-icons/fa';
import ProductCard from '../Card/ProductCard';
import NoProductFound from '../NoProductFound';
import { useCustomGetApi } from '@/hooks/CustomerHooks/useCustomGetApi';
import { BASE_URL, GET_SEARCH_PRODUCT_WITH_PAGINATION } from '@/constant';
import debounce from "lodash.debounce";
import ProductCardSkeleton from '../skeletons/ProductCardSkeleton';
import { useDispatch, useSelector } from 'react-redux';
import { AddTOCardApiCall } from '../../store/actions/CartActions/AddToCardAction';
import { initializeDeviceId } from '@/utilities/DeviceId';
import { MdClear, MdOutlineCancel } from 'react-icons/md';
import SmallSearchProuductCard from '../Card/SmallSearchProuductCard';
const ProductSearchModal = ({ toggle,onClick}) => {
    const { CartResponse, CartLoading, CartError } = useSelector(state => state?.AddToCart)
    // getting cart ids
    const { CartIds } = useSelector(state => state?.AllCartDetails)
    const Dispatch = useDispatch()

    const [products, setProducts] = useState([])

    //  first loading first 12 products
    const { getData: FetchProduct, data: FetchedProducts, loading: FetchedProductLoading } = useCustomGetApi()
    // load more product
    const { getData: FetchMoreProducts, data: MoreProduct, loading: NewProductLoading } = useCustomGetApi()
    const [NextPageUrl, setNextPageUrl] = useState(null)
    const [Search, setSearch] = useState("")
    useEffect(() => {
        FetchProduct(`${GET_SEARCH_PRODUCT_WITH_PAGINATION}/?page=1&q=silver`)
    }, [])

    //  storing the searched products
    useEffect(() => {
        if (FetchedProducts) {
            setProducts(FetchedProducts?.results?.results)
            setNextPageUrl(FetchedProducts?.next)
        }

    }, [FetchedProducts])


    const onSearch = async (search) => {
        let searchedProduct = await FetchProduct(`${GET_SEARCH_PRODUCT_WITH_PAGINATION}/?q=${search || "silver"}`);
        if (searchedProduct) {
            setProducts(searchedProduct?.results?.results);
            setNextPageUrl(FetchedProducts?.next)
        }
    };

    // Debounce onSearch by 500ms
    const debouncedSearch = useMemo(() => debounce(onSearch, 500), []);

    useEffect(() => {
        return () => debouncedSearch.cancel(); // cleanup on unmount
    }, []);


    const LoadMoreProduct = async () => {
        if (NextPageUrl) {
            // calling the next page api
            let newProducts = await FetchMoreProducts(NextPageUrl)
            if (newProducts) {
                setProducts([...products, ...newProducts?.results?.results])
                setNextPageUrl(newProducts?.next)
            }
        }

    }
    return (
        <Modal isOpen={true} className='p-0 position-' toggle={toggle} size="xl">
            {/* <ModalHeader tag="h3" className='fw-bolder text-black' toggle={toggle}>
     
            </ModalHeader> */}
            <ModalBody className='p-4'>
                <div className='d-flex justify-content-between align-items-center'>
                    <h3 className='text-black fw-bolder p-0 m-0'>Search In Store</h3>
                    <Button className='bg-transparent border-0' onClick={toggle}>
                        <MdOutlineCancel className='text-black' style={{ width: "25px", height: "25px" }} />
                    </Button>
                </div>
                <InputGroup className='position-relative'>
                    <Input
                        type="text"
                        placeholder="Search with..."
                        onChange={(e) => {
                            setSearch(e.target.value)
                            debouncedSearch(e.target.value)
                        }}
                        value={Search}
                        className="border-right-0" // Optional: removes right border for better visual connection with icon
                    />
                    {/* Clear button - only shows when there's text */}
                    {Search.length > 0 && (
                        <MdClear
                            onClick={() => {
                                setSearch("");
                                debouncedSearch(""); // Also clear the search results
                            }}
                            className="position-absolute btn-outline-primary"
                            style={{
                                top: "50%",
                                right: "60px", // Better alignment with search icon
                                transform: "translateY(-50%)", // Vertically center
                                width: "20px",
                                height: "20px",
                                cursor: "pointer",
                                zIndex: 10 // Ensure it's above other elements
                            }}
                        />
                    )}


                    <InputGroupText style={{ backgroundColor: 'transparent' }}>
                        <FaSearch />
                    </InputGroupText>
                </InputGroup>
               
                {/* <h3 className="mt-0 mb-0 pb-0 fw-bolder">Most Searched...</h3> */}
                <h3 className="mt-0 mb-0 pb-0 fw-bolder"> Your Search Result...</h3> 
                <div className='d-flex gap-0 row flex-wrap  overflow-x-hidden  overflow-y-scroll' style={{ height: "70vh" }}>
                    {/* Example Card 1 */}
                    {
                        FetchedProductLoading ? <ProductCardSkeleton count={4} /> :
                            products.length >= 1 ?
                                products.map((product) => {
                                    return (
                                        <div className='col-12 col-sm-6 col-md-6 col-lg-3'>
                                            <SmallSearchProuductCard
                                                IsCartAdded={CartIds.includes(product?.id)}
                                                loading={CartLoading}
                                                image={typeof product?.first_image == "string" ? `${BASE_URL}/${product?.first_image}` : null}
                                                title={product?.name}
                                                price={product?.mrp}
                                                originalPrice={product?.sale_price}
                                                subTitle={product?.style}
                                                onClick={onClick}
                                                customStyle={{
                                                    width: "100%",
                                                    marginTop: "8px",
                                                    // height:"290px",
                                                    maxHeight: "350px"
                                                }}
                                                onAddToCart={() => {
                                                    let payload = {
                                                        product_id: product?.id,
                                                        quantity: 1,
                                                        device_id: initializeDeviceId()
                                                    }
                                                    Dispatch(AddTOCardApiCall(payload))
                                                }}
                
                                            />
                                        </div>
                                    )
                                }) : <NoProductFound />
                    }

                    {
                        NextPageUrl !== null && <div className="d-flex justify-content-center mb-2 mt-2 pb-2 bg-white">
                            <Button
                                variant="danger"
                                size="sm"
                                color="danger"
                                onClick={LoadMoreProduct}
                                className="rounded-2 m-auto px-4 fw-bold mt-2"
                                style={{
                                    transition: 'all 0.3s',
                                    ':hover': {
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                                    }
                                }}
                            >
                                {
                                    NewProductLoading ? <div className="d-flex justify-content-center align-items-center">
                                        <Spinner>
                                            Loading...
                                        </Spinner>
                                        <span>loading...</span>
                                    </div> : "Load More..."
                                }
                            </Button>
                        </div>
                    }

                </div>
            </ModalBody>
        </Modal>
    );
};

export default ProductSearchModal;
