import React from 'react';
import {
    Modal,
    ModalHeader,
    ModalBody,
    Row,
    Col,
    Badge,
    Button
} from 'reactstrap';
import { X, ExternalLink, Calendar, User, Edit2 } from 'react-feather';
import { BASE_URL } from '@/constant';

const ViewAdminBanner = ({ toggle, bannerData }) => {
    return (
        <Modal
            isOpen={true}
            toggle={toggle}
            size="lg"
            centered
            className="modal-dialog-scrollable modal-view-banner"
        >
            <ModalHeader 
                toggle={toggle} 
                className="d-flex justify-content-between align-items-center"
                close={
                    <Button 
                        color="link" 
                        onClick={toggle} 
                        className="p-0"
                    >
                        <X size={20} className="text-muted" />
                    </Button>
                }
            >
                <div className="d-flex align-items-center">
                    <h5 className="mb-0 font-weight-bold">Slider Banner Details</h5>
                    <Badge 
                        color={bannerData?.is_active ? 'success' : 'secondary'} 
                        className="ml-2 py-1 px-2"
                        pill
                    >
                        {bannerData?.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                </div>
            </ModalHeader>

            <ModalBody className="p-4">
                {bannerData && (
                    <>
                        <Row className="mb-4">
                            <Col md={6}>
                                <div className="mb-4">
                                    <h6 className="text-muted small font-weight-bold text-uppercase mb-2">Title</h6>
                                    <p className="font-weight-medium text-dark">{bannerData.title}</p>
                                </div>
                                
                                <div className="mb-4">
                                    <h6 className="text-muted small font-weight-bold text-uppercase mb-2">Description</h6>
                                    <p className="font-weight-normal text-dark">
                                        {bannerData.desc || <span className="text-muted">No description</span>}
                                    </p>
                                </div>
                                
                                <div className="mb-4">
                                    <h6 className="text-muted small font-weight-bold text-uppercase mb-2">Display Order</h6>
                                    <div className="d-flex align-items-center">
                                        <span className="badge badge-primary text-dark rounded-circle mr-2 d-flex align-items-center justify-content-center" style={{ width: '24px', height: '24px' }}>
                                            {bannerData.display_order}
                                        </span>
                                        <span className="font-weight-medium">Priority position</span>
                                    </div>
                                </div>
                                
                                <div className="mb-4">
                                    <h6 className="text-muted small font-weight-bold text-uppercase mb-2">Link</h6>
                                    <a
                                        href={bannerData.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="d-flex align-items-center text-primary"
                                    >
                                        <ExternalLink size={14} className="mr-2" />
                                        <span className="text-truncate" style={{ maxWidth: '200px' }}>
                                            {bannerData.link}
                                        </span>
                                    </a>
                                </div>
                            </Col>

                            <Col md={6}>
                                <div className="mb-4">
                                    <h6 className="text-muted small font-weight-bold text-uppercase mb-2">Desktop Image</h6>
                                    <div className="border p-3 rounded bg-light text-center" style={{ minHeight: '180px' }}>
                                        {bannerData.image ? (
                                            <img
                                                src={`${BASE_URL}/${bannerData.image}`}
                                                alt="Desktop Banner"
                                                className="img-fluid rounded shadow-sm"
                                                style={{ maxHeight: '160px', objectFit: 'contain' }}
                                            />
                                        ) : (
                                            <div className="d-flex flex-column align-items-center justify-content-center h-100 text-muted">
                                                <div className="mb-2">No image available</div>
                                                <Button color="outline-secondary" size="sm">
                                                    Upload Image
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <h6 className="text-muted small font-weight-bold text-uppercase mb-2">Mobile Image</h6>
                                    <div className="border p-3 rounded bg-light text-center" style={{ minHeight: '180px' }}>
                                        {bannerData.mobile_image ? (
                                            <img
                                                src={`${BASE_URL}/${bannerData.mobile_image}`}
                                                alt="Mobile Banner"
                                                className="img-fluid rounded shadow-sm"
                                                style={{ maxHeight: '160px', objectFit: 'contain' }}
                                            />
                                        ) : (
                                            <div className="d-flex flex-column align-items-center justify-content-center h-100 text-muted">
                                                <div className="mb-2">No image available</div>
                                                <Button color="outline-secondary" size="sm">
                                                    Upload Image
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Col>
                        </Row>

                        <hr className="my-3 border-light" />

                        <Row>
                            <Col md={6}>
                                <div className="mb-3">
                                    <h6 className="text-muted small font-weight-bold text-uppercase mb-2">Created</h6>
                                    <div className="d-flex align-items-center">
                                        <Calendar size={16} className="text-muted mr-2" />
                                        <span className="small mt-1 ps-2">
                                            {new Date(bannerData.created_at).toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                                
                                {/* <div className="mb-3">
                                    <h6 className="text-muted small font-weight-bold text-uppercase mb-2">Created By</h6>
                                    <div className="d-flex align-items-center">
                                        <User size={16} className="text-muted mr-2" />
                                        <span className="small">User ID: {bannerData.created_by}</span>
                                    </div>
                                </div> */}
                            </Col>
                            
                            <Col md={6}>
                                <div className="mb-3">
                                    <h6 className="text-muted small font-weight-bold text-uppercase mb-2">Last Updated</h6>
                                    <div className="d-flex align-items-center">
                                        <Calendar size={16} className="text-muted mr-2 align-self-center" />
                                        <span className="small mt-1 ps-2">
                                            {new Date(bannerData.updated_at).toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                                
                                {/* <div className="mb-3">
                                    <h6 className="text-muted small font-weight-bold text-uppercase mb-2">Updated By</h6>
                                    <div className="d-flex align-items-center">
                                        <User size={16} className="text-muted mr-2" />
                                        <span className="small">User ID: {bannerData.updated_by}</span>
                                    </div>
                                </div> */}
                            </Col>
                        </Row>
                    </>
                )}
            </ModalBody>
        </Modal>
    );
};

export default ViewAdminBanner;