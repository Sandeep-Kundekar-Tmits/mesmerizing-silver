import React, { Fragment } from "react";
import { Container, Row, Col } from "reactstrap";
import {
  svgFreeShipping,
  svgservice,
  svgoffer,
  svgpayment,
} from "../../services/script";
import MasterServiceContent from "./MasterServiceContent";

const Data = [
  {
    link: svgFreeShipping,
    title: "Free Shipping",
    service: "Free shipping worldwide on all orders",
  },
  {
    link: svgservice,
    title: "24/7 Support",
    service: "Dedicated support available around the clock",
  },
  {
    link: svgoffer,
    title: "Special Offers",
    service: "Exclusive deals and seasonal promotions",
  },
  {
    link: svgpayment,
    title: "Secure Payments",
    service: "100% secure and encrypted payment options",
  },
];

const ServiceSection = ({ layoutClass, hrLine }) => {
  return (
    <Fragment>
      <section className={`service-section ${layoutClass}`}>
        <Container>
          <div className="service-wrapper">
            <Row className="justify-content-center">
              {Data.map((data, i) => (
                <Col
                  key={i}
                  xl="3"
                  lg="3"
                  md="6"
                  sm="6"
                  xs="12"
                  className={`service-column ${
                    hrLine ? "service-block1" : "service-block"
                  }`}
                >
                  <MasterServiceContent
                    link={data.link}
                    title={data.title}
                    service={data.service}
                    hrLine={hrLine}
                  />
                </Col>
              ))}
            </Row>
          </div>
        </Container>
      </section>
    </Fragment>
  );
};

export default ServiceSection;