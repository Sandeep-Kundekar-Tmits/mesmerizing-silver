import { Container } from "reactstrap"
import ProductCard from "../Card/ProductCard"

const SpecialProducts = ({ designClass, title, inner }) => {
    const Data = [
        {
            "id": 1,
            "image": "/images/bangles.jpg",
            "title": "Elegant Gold Bangles",
            "price": 340.00,
            "originalPrice": 850.00,
            "rating": 4.5
        },
        {
            "id": 2,
            "image": "/images/earrings.jpg",
            "title": "Silver Hoop Earrings",
            "price": 120.00,
            "originalPrice": 300.00,
            "rating": 4.0
        },
        {
            "id": 3,
            "image": "/images/necklace.jpg",
            "title": "Diamond Necklace",
            "price": 950.00,
            "originalPrice": 1500.00,
            "rating": 5.0
        },
        {
            "id": 4,
            "image": "/images/ring.jpg",
            "title": "Platinum Ring",
            "price": 670.00,
            "originalPrice": 920.00,
            "rating": 4.2
        },
        {
            "id": 5,
            "image": "/images/bracelet.jpg",
            "title": "Crystal Bracelet",
            "price": 210.00,
            "originalPrice": 400.00,
            "rating": 3.8
        },
        {
            "id": 6,
            "image": "/images/bracelet.jpg",
            "title": "Crystal Bracelet",
            "price": 210.00,
            "originalPrice": 400.00,
            "rating": 3.8
        },
        {
            "id": 7,
            "image": "/images/bracelet.jpg",
            "title": "Crystal Bracelet",
            "price": 210.00,
            "originalPrice": 400.00,
            "rating": 3.8
        },
        {
            "id": 8,
            "image": "/images/bracelet.jpg",
            "title": "Crystal Bracelet",
            "price": 210.00,
            "originalPrice": 400.00,
            "rating": 3.8
        }
    ]

    return (
        <div>
            <section className={designClass}>
                <Container>
                    <div className={title}>
                        <h4>exclusive products</h4>
                        <h2 className={inner}>special products</h2>

                        <hr role="tournament6"></hr>
                        <h4 className="text-primary">NEW ARRIVAL</h4>
                    </div>

                    <div className="row d-flex justify-content-between mt-3 m-auto">
                        {Data.map((product, index) => (
                            <div className="col-6 col-sm-6 col-md-6 col-lg-3 mb-4 ">
                                <ProductCard
                                    className=""
                                    customStyle={{ maxWidth: "270px" }}
                                    image="/images/bangles.jpg"
                                    title="New Bangles"
                                    price={340}
                                    originalPrice={850}
                                    rating={4.5}
                                    // onAddToCart={() => console.log('Added to cart')}
                                    // onViewDetails={() => console.log('View details')}
                                    // onAddToWishlist={() => console.log('Added to wishlist')}
                                />
                            </div>
                        ))}
                    </div>

                   
                </Container>

            </section>
        </div>
    )
}

export default SpecialProducts