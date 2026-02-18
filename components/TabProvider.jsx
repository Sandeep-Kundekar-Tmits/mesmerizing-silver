// Tabs.js
"use client"
import React, { useState } from 'react';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';
import classnames from 'classnames';

const TabProvider = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  const toggle = (tabId) => {
    if (activeTab !== tabId) setActiveTab(tabId);
  };

  return (
    <div>
      <Nav tabs>
        {tabs.map((tab) => (
          <NavItem key={tab.id}>
            <NavLink
              className={classnames({ active: activeTab === tab.id })}
              onClick={() => toggle(tab.id)}
              style={{ cursor: 'pointer' }}
            >
              {tab.title}
            </NavLink>
          </NavItem>
        ))}
      </Nav>

      <TabContent activeTab={activeTab} className="mt-3">
        {tabs.map((tab) => (
          <TabPane key={tab.id} tabId={tab.id} className='tabPane'>
            {tab.content}
          </TabPane>
        ))}
      </TabContent>
    </div>
  );
};

export default TabProvider