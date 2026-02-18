import { Badge, Button, Card, CardBody, CardTitle, FormGroup, Input, Label, ListGroup, ListGroupItem } from "reactstrap"
import image from "../../public/assets/images/jewellery/pro/8.jpg"
const OrderSummery = ({ orderItems, handleQuantityChange, couponCode, setCouponCode, applyCoupon }) => {
    return (
        <Card className="mb-4 shadow-sm">
            <CardBody>
                <CardTitle tag="h5">Order Summary</CardTitle>
                <ListGroup flush>
                    {orderItems.map((item) => (
                        <ListGroupItem key={item.id} className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                                <img
                                    src={image.src}
                                    alt={item.name}
                                    className="mr-3 rounded border"
                                    width="60"
                                    height="50"
                                />
                                <div style={{marginLeft:"8px"}}>
                                    <strong>{item.name}</strong>
                                    <div className="d-flex align-items-center mt-1">
                                        <Button
                                            size="sm"
                                            color="light"
                                            className="btn btn-primary border"
                                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                            disabled={item.quantity <= 1}
                                        >
                                            -
                                        </Button>
                                        <span className="mx-2">{item.quantity}</span>
                                        <Button
                                            size="sm"
                                            color="light"
                                            className="btn btn-primary border"
                                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                        >
                                            +
                                        </Button>
                                    </div>
                                </div>
                            </div>
                            <div>${(item.price * item.quantity).toFixed(2)}</div>
                        </ListGroupItem>
                    ))}

                    <ListGroupItem className="d-flex justify-content-between">
                        <div>Subtotal</div>
                        <div>500$</div>
                    </ListGroupItem>

                    <ListGroupItem className="d-flex justify-content-between">
                        <div>Shipping</div>
                        {/* <div>
                            {shippingCost === 0 ? (
                                <Badge color="success">FREE</Badge>
                            ) : (
                                `$${shippingCost.toFixed(2)}`
                            )}
                        </div> */}
                    </ListGroupItem>

                    {/* <ListGroupItem className="d-flex justify-content-between">
                        <div>Tax (8%)</div>
                        <div>${tax.toFixed(2)}</div>
                    </ListGroupItem> */}

                    {/* {discount > 0 && (
                        <ListGroupItem className="d-flex justify-content-between text-success">
                            <div>Discount</div>
                            <div>-${discount.toFixed(2)}</div>
                        </ListGroupItem>
                    )} */}

                    <ListGroupItem className="d-flex justify-content-between font-weight-bold">
                        <div>Total</div>
                        <div>500$</div>
                    </ListGroupItem>
                </ListGroup>

                <FormGroup className="mt-3">
                    <Label for="coupon">Coupon Code</Label>
                    <div className="d-flex">
                        <Input
                            id="coupon"
                            placeholder="Enter coupon code"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e)}
                        />
                        <Button
                            color="secondary"
                            className="ml-2"
                            onClick={applyCoupon}
                        >
                            Apply
                        </Button>
                    </div>
                    {/* {couponMessage && (
                        <small className={discount > 0 ? "text-success" : "text-danger"}>
                            {couponMessage}
                        </small>
                    )} */}
                </FormGroup>
            </CardBody>
        </Card>
    )
}
export default OrderSummery