import { BASE_URL } from '@/constant';
import React from 'react';
import { Row, Col, Modal, ModalHeader, ModalBody, ModalFooter, Button } from 'reactstrap';

const ViewBanners = ({ categoryData ,toggle }) => {
    return (

        <Modal isOpen={true} toggle={toggle} backdrop={true} centered size='lg'>
            <ModalHeader tag="h3"  toggle={toggle}>{categoryData?.name} Banners</ModalHeader>
            <ModalBody>
                <div className="card mb-4 border-0">
                    <div className="card-body">
                        <Row>
                            <Col md={6}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Web Icon</label>
                                    {categoryData?.img_icon ? (
                                        <div className="mt-2" style={{ width: "280px", height: "180px" }}>
                                            <img
                                                src={typeof categoryData.img_icon === "string" ? `${BASE_URL}/${categoryData.img_icon}` : URL.createObjectURL(categoryData.img_icon)}
                                                alt="Web Icon"
                                                className="img-thumbnail w-100 h-100"
                                            />
                                        </div>
                                    ) : (
                                        <div className="form-control-plaintext text-muted">No image selected</div>
                                    )}
                                </div>
                            </Col>
                            <Col md={6}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Mobile Icon</label>
                                    {categoryData?.img_icon_m ? (
                                         <div className="mt-2" style={{ width: "280px", height: "180px" }}>
                                            <img
                                                src={typeof categoryData.img_icon_m === "string" ? `${BASE_URL}/${categoryData.img_icon_m}` : URL.createObjectURL(categoryData.img_icon_m)}
                                                alt="Mobile Icon"
                                                className="img-thumbnail w-100 h-100"
                                            />
                                        </div>
                                    ) : (
                                        <div className="form-control-plaintext text-muted">No image selected</div>
                                    )}
                                </div>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Web Menu Image</label>
                                    {categoryData?.img_menu ? (
                                         <div className="mt-2" style={{ width: "280px", height: "180px" }}>
                                            <img
                                                src={typeof categoryData.img_menu === "string" ? `${BASE_URL}/${categoryData.img_menu}` : URL.createObjectURL(categoryData.img_menu)}
                                                alt="Web Menu"
                                                className="img-thumbnail w-100 h-100"
                                            />
                                        </div>
                                    ) : (
                                        <div className="form-control-plaintext text-muted">No image selected</div>
                                    )}
                                </div>
                            </Col>
                            <Col md={6}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Mobile Menu Image</label>
                                    {categoryData?.img_menu_m ? (
                                         <div className="mt-2" style={{ width: "280px", height: "180px" }}>
                                            <img
                                                src={typeof categoryData.img_menu_m === "string" ? `${BASE_URL}/${categoryData.img_menu_m}` : URL.createObjectURL(categoryData.img_menu_m)}
                                                alt="Mobile Menu"
                                                className="img-thumbnail w-100 h-100"
                                            />
                                        </div>
                                    ) : (
                                        <div className="form-control-plaintext text-muted">No image selected</div>
                                    )}
                                </div>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Web Banner</label>
                                    {categoryData?.img_banner ? (
                                         <div className="mt-2" style={{ width: "280px", height: "180px" }}>
                                            <img
                                                src={typeof categoryData.img_banner === "string" ? `${BASE_URL}/${categoryData.img_banner}` : URL.createObjectURL(categoryData.img_banner)}
                                                alt="Web Banner"
                                                className="img-thumbnail w-100 h-100"
                                            />
                                        </div>
                                    ) : (
                                        <div className="form-control-plaintext text-muted">No image selected</div>
                                    )}
                                </div>
                            </Col>
                            <Col md={6}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Mobile Banner</label>
                                    {categoryData?.img_banner_m ? (
                                         <div className="mt-2" style={{ width: "280px", height: "180px" }}>
                                            <img
                                                src={typeof categoryData.img_banner_m === "string" ? `${BASE_URL}/${categoryData.img_banner_m}` : URL.createObjectURL(categoryData.img_banner_m)}
                                                alt="Mobile Banner"
                                                className="img-thumbnail w-100 h-100"
                                            />
                                        </div>
                                    ) : (
                                        <div className="form-control-plaintext text-muted">No image selected</div>
                                    )}
                                </div>
                            </Col>
                        </Row>
                    </div>
                </div>
            </ModalBody>
           
        </Modal>

    );
};

export default ViewBanners;