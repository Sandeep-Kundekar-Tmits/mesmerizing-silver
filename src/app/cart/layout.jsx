import React, { memo } from 'react';
import { Container } from 'reactstrap';
import Breadcrubs from '../../../components/Breadcrubs';

const Cardlayout = memo(({ children }) => (
  <div className="bg-white" style={{ minHeight: 'auto' }}>
    <Breadcrubs parent="Home" title="Cart" />
    <Container fluid>
      {children}
    </Container>
  </div>
));

export default Cardlayout;