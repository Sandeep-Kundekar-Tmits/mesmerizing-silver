// mockData.js
export const dummyUsers = [
    {
      id: 1,
      username: 'admin',
      email: 'admin@example.com',
      role: 'Admin',
      status: 'Active',
      createdDate: '2023-01-15T00:00:00Z',
      lastLogin: '2023-06-20T14:30:00Z',
      isSuperAdmin: true
    },
    {
      id: 2,
      username: 'manager1',
      email: 'manager1@example.com',
      role: 'Manager',
      status: 'Active',
      createdDate: '2023-02-10T00:00:00Z',
      lastLogin: '2023-06-20T10:15:00Z',
      isSuperAdmin: false
    },
    {
      id: 3,
      username: 'support1',
      email: 'support1@example.com',
      role: 'Support',
      status: 'Active',
      createdDate: '2023-03-05T00:00:00Z',
      lastLogin: '2023-06-19T16:45:00Z',
      isSuperAdmin: false
    },
    {
      id: 4,
      username: 'manager2',
      email: 'manager2@example.com',
      role: 'Manager',
      status: 'Inactive',
      createdDate: '2023-04-20T00:00:00Z',
      lastLogin: '2023-05-15T09:30:00Z',
      isSuperAdmin: false
    },
    {
      id: 5,
      username: 'support2',
      email: 'support2@example.com',
      role: 'Support',
      status: 'Active',
      createdDate: '2023-05-12T00:00:00Z',
      lastLogin: '2023-06-20T08:20:00Z',
      isSuperAdmin: false
    },
    {
      id: 6,
      username: 'support3',
      email: 'support3@example.com',
      role: 'Support',
      status: 'Inactive',
      createdDate: '2023-06-01T00:00:00Z',
      lastLogin: '2023-06-10T14:10:00Z',
      isSuperAdmin: false
    }
  ];
  
  export const dummyActivityLogs = [
    {
      id: 1,
      action: 'Created user support3',
      timestamp: '2023-06-01T10:15:00Z',
      performedBy: 'admin',
      ipAddress: '192.168.1.100',
      metadata: {
        userId: 6,
        changes: ['account created']
      }
    },
    {
      id: 2,
      action: 'Updated user manager2',
      timestamp: '2023-05-16T09:30:00Z',
      performedBy: 'admin',
      ipAddress: '192.168.1.100',
      metadata: {
        userId: 4,
        changes: ['status']
      }
    },
    {
      id: 3,
      action: 'Deleted user temp_user',
      timestamp: '2023-05-10T14:45:00Z',
      performedBy: 'manager1',
      ipAddress: '10.0.0.15',
      metadata: {
        userId: 7
      }
    },
    {
      id: 4,
      action: 'Updated role permissions',
      timestamp: '2023-04-25T11:20:00Z',
      performedBy: 'admin',
      ipAddress: '192.168.1.100',
      metadata: {
        roleId: 2,
        changes: ['permissions']
      }
    },
    {
      id: 5,
      action: 'Reset password for support1',
      timestamp: '2023-04-18T16:30:00Z',
      performedBy: 'manager1',
      ipAddress: '10.0.0.15',
      metadata: {
        userId: 3
      }
    },
    {
      id: 6,
      action: 'Created user manager2',
      timestamp: '2023-04-20T09:15:00Z',
      performedBy: 'admin',
      ipAddress: '192.168.1.100',
      metadata: {
        userId: 4,
        changes: ['account created']
      }
    }
  ];
  
  export const dummyLoginHistory = [
    {
      id: 1,
      userId: 1,
      username: 'admin',
      ipAddress: '192.168.1.100',
      deviceInfo: 'Chrome on Windows 10',
      loginTime: '2023-06-20T14:30:00Z',
      success: true,
      failureReason: null
    },
    {
      id: 2,
      userId: 2,
      username: 'manager1',
      ipAddress: '10.0.0.15',
      deviceInfo: 'Firefox on MacOS',
      loginTime: '2023-06-20T10:15:00Z',
      success: true,
      failureReason: null
    },
    {
      id: 3,
      userId: 3,
      username: 'support1',
      ipAddress: '172.16.0.8',
      deviceInfo: 'Safari on iPhone',
      loginTime: '2023-06-19T16:45:00Z',
      success: true,
      failureReason: null
    },
    {
      id: 4,
      userId: 5,
      username: 'support2',
      ipAddress: '192.168.1.105',
      deviceInfo: 'Edge on Windows 11',
      loginTime: '2023-06-20T08:20:00Z',
      success: true,
      failureReason: null
    },
    {
      id: 5,
      username: 'unknown',
      ipAddress: '192.168.1.200',
      deviceInfo: 'Chrome on Android',
      loginTime: '2023-06-20T07:45:00Z',
      success: false,
      failureReason: 'Invalid credentials'
    },
    {
      id: 6,
      userId: 4,
      username: 'manager2',
      ipAddress: '10.0.0.25',
      deviceInfo: 'Chrome on Windows 10',
      loginTime: '2023-05-15T09:30:00Z',
      success: true,
      failureReason: null
    }
  ];
  
  export const roles = ['Admin', 'Manager', 'Support'];
  
  export const permissions = [
    'users.view',
    'users.create',
    'users.edit',
    'users.delete',
    'roles.view',
    'roles.edit',
    'activity.view',
    'settings.edit'
  ];
  
  export const rolePermissions = {
    Admin: [
      'users.view',
      'users.create',
      'users.edit',
      'users.delete',
      'roles.view',
      'roles.edit',
      'activity.view',
      'settings.edit'
    ],
    Manager: [
      'users.view',
      'users.create',
      'users.edit',
      'activity.view'
    ],
    Support: [
      'users.view',
      'activity.view'
    ]
  };